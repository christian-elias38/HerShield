"use strict";exports.id=851,exports.ids=[851],exports.modules={82851:(e,t,r)=>{r.d(t,{SK:()=>l,Ls:()=>i,ed:()=>E,w$:()=>c,SM:()=>N,Mb:()=>f,c_:()=>d,qt:()=>T,Gv:()=>u});var s=r(6005),n=r.n(s),o=r(32658),a=r(37835);let i="hershield_session",l="hershield_guest";function d(e){let t=n().randomBytes(16).toString("hex"),r=n().scryptSync(e,t,64).toString("hex");return`${t}:${r}`}function u(e,t){let[r,s]=t.split(":");if(!r||!s)return!1;let o=n().scryptSync(e,r,64),a=Buffer.from(s,"hex");return o.length===a.length&&n().timingSafeEqual(o,a)}function T(e){return n().createHash("sha256").update(e).digest("hex")}function E(e,t=!0){let r=(0,a.z)(),s=n().randomBytes(32).toString("hex"),o=T(s),i=Date.now(),l=i+(t?2592e6:864e5);return r.prepare("INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)").run(n().randomUUID(),e,o,l,i),{token:s,expiresAt:l}}function c(e){(0,a.z)().prepare("DELETE FROM sessions WHERE token_hash = ?").run(T(e))}function f(){let e=(0,o.cookies)(),t=function(e){if(!e)return null;let t=(0,a.z)().prepare(`
    SELECT u.id, u.full_name, u.email, u.language, u.created_at, s.expires_at
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ?
  `).get(T(e));if(!t)return null;if(t.expires_at<Date.now())return c(e),null;let r="am"===t.language||"om"===t.language?t.language:"en";return{id:t.id,fullName:t.full_name,email:t.email,language:r,createdAt:t.created_at}}(e.get(i)?.value);if(t)return{user:t,guestId:null,ownerKey:`user:${t.id}`};let r=e.get(l)?.value||null;return{user:null,guestId:r,ownerKey:r?`guest:${r}`:null}}function N(){let e=(0,o.cookies)();return e.get(l)?.value||n().randomUUID()}},37835:(e,t,r)=>{r.d(t,{z:()=>u});var s=r(85861),n=r(87561),o=r.n(n),a=r(49411),i=r.n(a);let l=i().join(process.cwd(),"data"),d=i().join(l,"hershield.db");function u(){if(!global.__hershieldDb){o().existsSync(l)||o().mkdirSync(l,{recursive:!0});let e=new s.DatabaseSync(d);(function(e){e.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      language TEXT NOT NULL DEFAULT 'en',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS password_resets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS mission_completions (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      guest_id TEXT,
      mission_id TEXT NOT NULL,
      points INTEGER NOT NULL,
      accuracy INTEGER NOT NULL,
      choices_json TEXT NOT NULL,
      completed_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS learning_events (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      guest_id TEXT,
      event_type TEXT NOT NULL,
      category TEXT NOT NULL,
      points INTEGER NOT NULL DEFAULT 0,
      metadata_json TEXT NOT NULL DEFAULT '{}',
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS skill_progress (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      user_id TEXT,
      guest_id TEXT,
      skill TEXT NOT NULL,
      earned INTEGER NOT NULL DEFAULT 0,
      possible INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL,
      UNIQUE(owner_key, skill)
    );

    CREATE TABLE IF NOT EXISTS safety_checkups (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      guest_id TEXT,
      score INTEGER NOT NULL,
      max_score INTEGER NOT NULL,
      answers_json TEXT NOT NULL,
      recommendations_json TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS prevention_progress (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      user_id TEXT,
      guest_id TEXT,
      stage TEXT NOT NULL,
      completed_at INTEGER NOT NULL,
      UNIQUE(owner_key, stage)
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      user_id TEXT,
      guest_id TEXT,
      badge_key TEXT NOT NULL,
      unlocked_at INTEGER NOT NULL,
      UNIQUE(owner_key, badge_key)
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
    CREATE INDEX IF NOT EXISTS idx_missions_user ON mission_completions(user_id, completed_at);
    CREATE INDEX IF NOT EXISTS idx_missions_guest ON mission_completions(guest_id, completed_at);
    CREATE INDEX IF NOT EXISTS idx_events_user ON learning_events(user_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_events_guest ON learning_events(guest_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_skills_owner ON skill_progress(owner_key);
  `)})(e),global.__hershieldDb=e}return global.__hershieldDb}},74597:(e,t,r)=>{Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"DraftMode",{enumerable:!0,get:function(){return o}});let s=r(45869),n=r(43101);class o{get isEnabled(){return this._provider.isEnabled}enable(){let e=s.staticGenerationAsyncStorage.getStore();return e&&(0,n.trackDynamicDataAccessed)(e,"draftMode().enable()"),this._provider.enable()}disable(){let e=s.staticGenerationAsyncStorage.getStore();return e&&(0,n.trackDynamicDataAccessed)(e,"draftMode().disable()"),this._provider.disable()}constructor(e){this._provider=e}}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},32658:(e,t,r)=>{Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{cookies:function(){return E},draftMode:function(){return c},headers:function(){return T}});let s=r(22271),n=r(66660),o=r(80240),a=r(72934),i=r(74597),l=r(43101),d=r(45869),u=r(54580);function T(){let e="headers",t=d.staticGenerationAsyncStorage.getStore();if(t){if(t.forceStatic)return n.HeadersAdapter.seal(new Headers({}));(0,l.trackDynamicDataAccessed)(t,e)}return(0,u.getExpectedRequestStore)(e).headers}function E(){let e="cookies",t=d.staticGenerationAsyncStorage.getStore();if(t){if(t.forceStatic)return s.RequestCookiesAdapter.seal(new o.RequestCookies(new Headers({})));(0,l.trackDynamicDataAccessed)(t,e)}let r=(0,u.getExpectedRequestStore)(e),n=a.actionAsyncStorage.getStore();return(null==n?void 0:n.isAction)||(null==n?void 0:n.isAppRoute)?r.mutableCookies:r.cookies}function c(){let e=(0,u.getExpectedRequestStore)("draftMode");return new i.DraftMode(e.draftMode)}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},66660:(e,t,r)=>{Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{HeadersAdapter:function(){return o},ReadonlyHeadersError:function(){return n}});let s=r(15020);class n extends Error{constructor(){super("Headers cannot be modified. Read more: https://nextjs.org/docs/app/api-reference/functions/headers")}static callable(){throw new n}}class o extends Headers{constructor(e){super(),this.headers=new Proxy(e,{get(t,r,n){if("symbol"==typeof r)return s.ReflectAdapter.get(t,r,n);let o=r.toLowerCase(),a=Object.keys(e).find(e=>e.toLowerCase()===o);if(void 0!==a)return s.ReflectAdapter.get(t,a,n)},set(t,r,n,o){if("symbol"==typeof r)return s.ReflectAdapter.set(t,r,n,o);let a=r.toLowerCase(),i=Object.keys(e).find(e=>e.toLowerCase()===a);return s.ReflectAdapter.set(t,i??r,n,o)},has(t,r){if("symbol"==typeof r)return s.ReflectAdapter.has(t,r);let n=r.toLowerCase(),o=Object.keys(e).find(e=>e.toLowerCase()===n);return void 0!==o&&s.ReflectAdapter.has(t,o)},deleteProperty(t,r){if("symbol"==typeof r)return s.ReflectAdapter.deleteProperty(t,r);let n=r.toLowerCase(),o=Object.keys(e).find(e=>e.toLowerCase()===n);return void 0===o||s.ReflectAdapter.deleteProperty(t,o)}})}static seal(e){return new Proxy(e,{get(e,t,r){switch(t){case"append":case"delete":case"set":return n.callable;default:return s.ReflectAdapter.get(e,t,r)}}})}merge(e){return Array.isArray(e)?e.join(", "):e}static from(e){return e instanceof Headers?e:new o(e)}append(e,t){let r=this.headers[e];"string"==typeof r?this.headers[e]=[r,t]:Array.isArray(r)?r.push(t):this.headers[e]=t}delete(e){delete this.headers[e]}get(e){let t=this.headers[e];return void 0!==t?this.merge(t):null}has(e){return void 0!==this.headers[e]}set(e,t){this.headers[e]=t}forEach(e,t){for(let[r,s]of this.entries())e.call(t,s,r,this)}*entries(){for(let e of Object.keys(this.headers)){let t=e.toLowerCase(),r=this.get(t);yield[t,r]}}*keys(){for(let e of Object.keys(this.headers)){let t=e.toLowerCase();yield t}}*values(){for(let e of Object.keys(this.headers)){let t=this.get(e);yield t}}[Symbol.iterator](){return this.entries()}}},22271:(e,t,r)=>{Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{MutableRequestCookiesAdapter:function(){return T},ReadonlyRequestCookiesError:function(){return a},RequestCookiesAdapter:function(){return i},appendMutableCookies:function(){return u},getModifiedCookieValues:function(){return d}});let s=r(80240),n=r(15020),o=r(45869);class a extends Error{constructor(){super("Cookies can only be modified in a Server Action or Route Handler. Read more: https://nextjs.org/docs/app/api-reference/functions/cookies#cookiessetname-value-options")}static callable(){throw new a}}class i{static seal(e){return new Proxy(e,{get(e,t,r){switch(t){case"clear":case"delete":case"set":return a.callable;default:return n.ReflectAdapter.get(e,t,r)}}})}}let l=Symbol.for("next.mutated.cookies");function d(e){let t=e[l];return t&&Array.isArray(t)&&0!==t.length?t:[]}function u(e,t){let r=d(t);if(0===r.length)return!1;let n=new s.ResponseCookies(e),o=n.getAll();for(let e of r)n.set(e);for(let e of o)n.set(e);return!0}class T{static wrap(e,t){let r=new s.ResponseCookies(new Headers);for(let t of e.getAll())r.set(t);let a=[],i=new Set,d=()=>{let e=o.staticGenerationAsyncStorage.getStore();if(e&&(e.pathWasRevalidated=!0),a=r.getAll().filter(e=>i.has(e.name)),t){let e=[];for(let t of a){let r=new s.ResponseCookies(new Headers);r.set(t),e.push(r.toString())}t(e)}};return new Proxy(r,{get(e,t,r){switch(t){case l:return a;case"delete":return function(...t){i.add("string"==typeof t[0]?t[0]:t[0].name);try{e.delete(...t)}finally{d()}};case"set":return function(...t){i.add("string"==typeof t[0]?t[0]:t[0].name);try{return e.set(...t)}finally{d()}};default:return n.ReflectAdapter.get(e,t,r)}}})}}}};