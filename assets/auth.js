/**
 * ระบบจัดการการเข้าสู่ระบบ, Session และ Cookie
 */
const FarmAuth = {
    COOKIE_NAME: "smart_farm_session",

    setCookie(name, value, minutes) {
        const date = new Date();
        date.setTime(date.getTime() + (minutes * 60 * 1000));
        const expires = "expires=" + date.toUTCString();
        document.cookie = `${name}=${encodeURIComponent(value)}; ${expires}; path=/; SameSite=Lax`;
    },

    getCookie(name) {
        const target = name + "=";
        const parts = document.cookie.split(";");
        for (let i = 0; i < parts.length; i++) {
            let c = parts[i].trim();
            if (c.indexOf(target) === 0) {
                return decodeURIComponent(c.substring(target.length, c.length));
            }
        }
        return null;
    },

    deleteCookie(name) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    },

    createSession(userObj) {
        const cfg = window.FARM_CONFIG || {};
        const timeoutMin = cfg.SESSION_TIMEOUT_MINUTES || 30;
        const now = Date.now();
        const expiresAt = now + timeoutMin * 60 * 1000;

        const sessionData = {
            username: userObj.username,
            displayName: userObj.displayName || userObj.username,
            loginAt: now,
            expiresAt: expiresAt
        };

        const serialized = JSON.stringify(sessionData);
        this.setCookie(this.COOKIE_NAME, serialized, timeoutMin);
        sessionStorage.setItem(this.COOKIE_NAME, serialized);
        localStorage.setItem("smart_farm_last_login", new Date(now).toLocaleString("th-TH"));
    },

    getSession() {
        let raw = this.getCookie(this.COOKIE_NAME);
        if (!raw) {
            raw = sessionStorage.getItem(this.COOKIE_NAME);
        }
        if (!raw) return null;

        try {
            const data = JSON.parse(raw);
            if (!data.expiresAt || Date.now() > data.expiresAt) {
                this.logout(false);
                return null;
            }
            return data;
        } catch (e) {
            this.logout(false);
            return null;
        }
    },

    refreshSession() {
        const session = this.getSession();
        if (!session) return false;
        const cfg = window.FARM_CONFIG || {};
        const timeoutMin = cfg.SESSION_TIMEOUT_MINUTES || 30;
        session.expiresAt = Date.now() + timeoutMin * 60 * 1000;
        const serialized = JSON.stringify(session);
        this.setCookie(this.COOKIE_NAME, serialized, timeoutMin);
        sessionStorage.setItem(this.COOKIE_NAME, serialized);
        return true;
    },

    requireAuth() {
        const session = this.getSession();
        if (!session) {
            window.location.replace("index.html?reason=expired");
            return null;
        }
        return session;
    },

    logout(redirect = true) {
        this.deleteCookie(this.COOKIE_NAME);
        sessionStorage.removeItem(this.COOKIE_NAME);
        if (redirect) {
            window.location.replace("index.html?reason=logout");
        }
    }
};
