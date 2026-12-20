/** Passable Navbar v1.1.2 | Material 3 Expressive Hybrid Global & Card Navbar */
"use strict";(()=>{function B(t){var s;let{LitElement:a,html:n,css:d}=t;return s=class extends a{constructor(){super(),this.hass=void 0,this.config=void 0}static getConfigElement(){return document.createElement("passable-navbar-card-editor")}static getStubConfig(){return{type:"custom:passable-navbar-card",style:"floating",position:"bottom",glass:!0,mobile_max_routes:5,routes:[{label:"Home",icon:"mdi:home",url:"/lovelace/0"},{label:"Areas",icon:"mdi:view-dashboard",url:"/lovelace/areas"},{label:"Settings",icon:"mdi:cog",url:"/config/dashboard"}]}}setConfig(e){if(!e||!Array.isArray(e.routes))throw new Error("passable-navbar-card requires a 'routes' array.");this.config={...e}}getGridOptions(){return{columns:12,rows:"auto",min_columns:4}}getCardSize(){return 1}_isGlobalActive(){try{return!!document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.__passableNavbarGlobalActive}catch{return!1}}_isEditMode(){try{return!!document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.lovelace?.editMode}catch{return!1}}render(){if(!this.config)return n``;let e=this._isGlobalActive(),i=this._isEditMode();return e?i?n`
              <ha-card class="pn-card-stub">
                <span class="stub-icon"><ha-icon icon="mdi:dock-bottom"></ha-icon></span>
                <div class="stub-text">
                  <div class="stub-title">Passable Navbar (Global Mode Active)</div>
                  <div class="stub-sub">Managed by top-level <code>passable_navbar:</code> config — this card is suppressed.</div>
                </div>
              </ha-card>
            `:n`<ha-card class="pn-card-empty"></ha-card>`:n`
        <ha-card class="${i?"pn-card-stub":"pn-card-empty"}">
          ${i?n`
                <span class="stub-icon"><ha-icon icon="mdi:dock-bottom"></ha-icon></span>
                <div class="stub-text">
                  <div class="stub-title">Passable Navbar</div>
                  <div class="stub-sub">
                    ${this.config.style||"floating"} · ${this.config.position||"bottom"} · ${this.config.routes.length} routes
                  </div>
                </div>
              `:""}
          <passable-navbar-shell
            .hass=${this.hass}
            .config=${this.config}
          ></passable-navbar-shell>
        </ha-card>
      `}},s.properties={hass:{attribute:!1},config:{attribute:!1}},s.styles=d`
      :host {
        display: block;
      }
      ha-card.pn-card-stub {
        background: var(--md-sys-color-surface-container, var(--card-background-color));
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        border-radius: var(--ha-card-border-radius, 24px);
        border: 1px solid var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));
        padding: 12px 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        transition: background var(--md-sys-motion-expressive-effects-default, 200ms ease);
      }
      ha-card.pn-card-empty {
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 0;
        margin: 0;
        min-height: 0;
        height: 0;
        overflow: visible;
      }
      .stub-icon {
        width: 38px;
        height: 38px;
        border-radius: 9999px;
        background: var(--md-sys-color-primary-container, color-mix(in srgb, var(--primary-color, #0284c7) 18%, transparent));
        color: var(--md-sys-color-on-primary-container, var(--primary-color, #0284c7));
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .stub-text {
        min-width: 0;
        flex: 1;
      }
      .stub-title {
        font-size: 14px;
        font-weight: 600;
      }
      .stub-sub {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition-duration: 0.01ms !important;
        }
      }
    `,s}function I(t){var s;let{LitElement:a,html:n,css:d}=t;return s=class extends a{constructor(){super(),this.hass=void 0,this._config=void 0}setConfig(e){this._config={...e}}_valueChanged(e){if(!this._config)return;let i={...this._config,...e.detail.value};this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:i}}))}render(){if(!this.hass||!this._config)return n``;let e=[{name:"style",label:"Navbar Style",selector:{select:{mode:"dropdown",options:[{value:"floating",label:"Floating Pill"},{value:"docked",label:"Docked Edge-to-Edge"}]}}},{name:"position",label:"Position",selector:{select:{mode:"dropdown",options:[{value:"bottom",label:"Bottom"},{value:"left",label:"Left Rail"},{value:"right",label:"Right Rail"},{value:"top",label:"Top"}]}}},{name:"glass",label:"Glass Backdrop Blur",selector:{boolean:{}}},{name:"show_labels",label:"Show Route Labels",selector:{boolean:{}}},{name:"mobile_max_routes",label:"Max Mobile Routes before 'More' (0 = show all)",selector:{number:{min:0,max:8,mode:"box"}}}];return n`
        <div class="editor-wrap">
          <div class="editor-note">
            <strong>Tip:</strong> For flicker-free navigation across all views, move this configuration to a top-level
            <code>passable_navbar:</code> block in your dashboard's Raw Configuration Editor. Use YAML to configure
            <code>routes</code>, <code>standalone_buttons</code>, <code>badge_rules</code>, <code>media_player</code>,
            <code>accessory_actions</code>, and <code>profiles</code>.
          </div>
          <ha-form
            .hass=${this.hass}
            .data=${this._config}
            .schema=${e}
            .computeLabel=${i=>i.label||i.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>
      `}},s.properties={hass:{attribute:!1},_config:{state:!0}},s.styles=d`
      :host {
        display: block;
      }
      .editor-wrap {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 4px 0;
      }
      .editor-note {
        font-size: 12px;
        line-height: 1.45;
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--md-sys-color-surface-container-high, rgba(128, 128, 128, 0.1));
        color: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      }
    `,s}function V(){try{return document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")||null}catch{return null}}function Q(){try{return document.querySelector("home-assistant")?.hass}catch{return}}function Z(){let t=window.location.pathname.split("/").filter(Boolean);return t.length>=2?t[t.length-1].toLowerCase():""}function J(t){try{let a=t.shadowRoot?.querySelector("#view");if(!a)return null;let n=a.querySelector("hui-view-container")||a.querySelector("hui-view")||a.firstElementChild;if(!n)return null;let d=n.shadowRoot?.querySelector("hui-view")||n.querySelector("hui-view")||n;return d.shadowRoot?.querySelector("hui-sections-view, hui-masonry-view, hui-sidebar-view, hui-panel-view")||d.querySelector("hui-sections-view, hui-masonry-view, hui-sidebar-view, hui-panel-view")||d}catch{return null}}function M(t){if(t)try{t.shadowRoot?.querySelector("#passable-navbar-view-spacer")?.remove(),t.dataset.pnPadded&&(t.style.paddingBottom="",delete t.dataset.pnPadded)}catch{}}function E(t,a,n){let d=t.shadowRoot;if(!d)return null;let s=d.querySelector("#passable-navbar-padding");if(!a)return s?.remove(),M(n),t.style.removeProperty("--passable-navbar-bottom-offset"),null;s||(s=document.createElement("style"),s.id="passable-navbar-padding",d.appendChild(s));let p=[];if(a.position==="top"&&a.topPx>0?p.push(`padding-top: ${a.topPx}px !important;`):a.position==="left"&&a.railPx>0?p.push(`padding-left: ${a.railPx}px !important;`):a.position==="right"&&a.railPx>0&&p.push(`padding-right: ${a.railPx}px !important;`),a.position==="bottom"&&a.bottomPx>0){let e=`${a.bottomPx}px`;t.style.setProperty("--passable-navbar-bottom-offset",e),s.textContent="#view, hui-view-container { box-sizing: border-box !important; }";let i=J(t);if(n&&n!==i&&M(n),i)if(i.shadowRoot){let c=i.shadowRoot.querySelector("#passable-navbar-view-spacer");c||(c=document.createElement("style"),c.id="passable-navbar-view-spacer",i.shadowRoot.appendChild(c)),c.textContent=`:host { padding-bottom: ${e} !important; box-sizing: border-box !important; }`}else i.style.paddingBottom=e,i.dataset.pnPadded="1";return i}return M(n),t.style.removeProperty("--passable-navbar-bottom-offset"),s.textContent=p.length?`#view, hui-view-container { ${p.join(" ")} box-sizing: border-box !important; }`:"",null}function O(){if(typeof window>"u"||window.__passableNavbarGlobalStarted)return;window.__passableNavbarGlobalStarted=!0;let t=null,a=null,n,d,s="",p,e=null,i=null,c=()=>{t&&(t.__passableNavbarGlobalActive=!1,E(t,null,i)),a&&a.parentNode&&a.parentNode.removeChild(a),a=null,t=null,n=void 0,p=void 0,e=null,i=null},l=()=>{let r=V();if(!r||!r.shadowRoot){a&&c();return}let g=r.lovelace?.config?.passable_navbar;if(!g||g.enabled===!1){(t===r||a)&&c();return}let v=r.hass||Q(),b=!!r.lovelace?.editMode,o=g.hide_in_edit_mode!==!1,m=Z(),u=Array.isArray(g.exclude_views)&&g.exclude_views.some(y=>String(y).toLowerCase()===m);if(r.__passableNavbarGlobalActive=!0,o&&b||u){a&&(a.style.display="none"),i=E(r,null,i),p=b;return}if(t!==r||!a||!r.shadowRoot.contains(a)){a&&a.parentNode&&a.parentNode.removeChild(a),t=r;let y=document.createElement("passable-navbar-shell");y.addEventListener("passable-navbar-metrics",x=>{let h=x.detail;e=h,t&&(i=E(t,h,i))}),r.shadowRoot.appendChild(y),a=y,n=void 0,d=void 0,s="",i=null}a.style.display="";let f=window.location.pathname;g!==n&&(a.config=g,n=g),f!==s&&(a.activePath=f,s=f),v&&(v!==d||b!==p)&&(a.hass=v,d=v,p=b),e&&t&&(i=E(t,e,i))};window.addEventListener("location-changed",()=>{setTimeout(l,60),setTimeout(l,260)}),window.addEventListener("popstate",()=>{setTimeout(l,60),setTimeout(l,260)}),window.addEventListener("ll-rebuild",()=>setTimeout(l,80)),window.setInterval(l,450),l()}function q(){let t=customElements.get("ha-panel-lovelace")||customElements.get("hui-entities-card")||customElements.get("hui-masonry-view")||customElements.get("hc-main");if(!t)return null;let a=Object.getPrototypeOf(t);return!a||!a.prototype?.html||!a.prototype?.css?null:{LitElement:a,html:a.prototype.html,css:a.prototype.css}}function H(t){let a=q();if(a){t(a);return}Promise.race([customElements.whenDefined("ha-panel-lovelace"),customElements.whenDefined("hui-entities-card"),customElements.whenDefined("hui-masonry-view"),customElements.whenDefined("hc-main")]).then(()=>{let n=q();n?t(n):setTimeout(()=>H(t),50)})}function T(t){if(!t)return;let a=t.startsWith("/")?t:`/${t}`;window.location.pathname!==a&&(window.history.pushState(null,"",a),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}function C(t,a,n,d){if(!(!n||n.action==="none"))switch(n.action){case"navigate":{let s=n.navigation_path||n.url;s&&T(s);break}case"url":{let s=n.url_path||n.url;if(!s)break;n.new_tab?window.open(s,"_blank","noopener,noreferrer"):window.location.href=s;break}case"call-service":case"perform-action":{if(!a)break;let s=n.service||n.perform_action;if(!s||!s.includes("."))break;let[p,e]=s.split(".",2),i=n.service_data||n.data||{};a.callService(p,e,i,n.target);break}case"toggle":{let s=n.entity||n.entity_id;if(!a||!s)break;a.callService("homeassistant","toggle",{entity_id:s});break}case"more-info":{let s=n.entity||n.entity_id;if(!s)break;t.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:s}}));break}case"sheet_card":{d(n);break}case"fire-dom-event":{t.dispatchEvent(new CustomEvent("ll-custom",{bubbles:!0,composed:!0,detail:n}));break}default:break}}function ee(t,a,n){t/=255,a/=255,n/=255;let d=Math.max(t,a,n),s=Math.min(t,a,n),p=0,e=0,i=(d+s)/2;if(d!==s){let c=d-s;switch(e=i>.5?c/(2-d-s):c/(d+s),d){case t:p=(a-n)/c+(a<n?6:0);break;case a:p=(n-t)/c+2;break;default:p=(t-a)/c+4;break}p/=6}return[Math.round(p*360),Math.round(e*100),Math.round(i*100)]}var S=new Map,te=40;function Y(t,a){if(S.size>=te){let n=S.keys().next().value;n!==void 0&&S.delete(n)}S.set(t,a)}function ae(t){if(t.startsWith("/")||t.startsWith("data:")||t.startsWith("blob:"))return!0;if(typeof window<"u"&&window.location?.origin)try{return new URL(t,window.location.origin).origin===window.location.origin}catch{return!1}return!1}function ne(t,a,n){let d=document.createElement("canvas");d.width=24,d.height=24;let s=d.getContext("2d");if(!s)return null;s.drawImage(t,0,0,24,24);let p=s.getImageData(0,0,24,24).data,e=new Map,i=new Map;for(let o=0;o<p.length;o+=4){if(p[o+3]<180)continue;let[u,f,y]=ee(p[o],p[o+1],p[o+2]);if(y<12||y>92)continue;let x=Math.floor(u/15)*15,h=f/100,_=h*h+.15,w=i.get(x)||{score:0,hSum:0,sSum:0,count:0};if(w.score+=_,w.hSum+=u,w.sSum+=f,w.count+=1,i.set(x,w),f>=18&&y>=15&&y<=85){let k=e.get(x)||{score:0,hSum:0,sSum:0,count:0};k.score+=_,k.hSum+=u,k.sSum+=f,k.count+=1,e.set(x,k)}}let c=e.size>0?e:i;if(c.size===0)return null;let l=null;if(c.forEach(o=>{(!l||o.score>l.score)&&(l=o)}),!l)return null;let r=Math.round(l.hSum/l.count),g=Math.round(l.sSum/l.count);if(n){let o=Math.max(22,Math.min(46,g)),m=Math.max(52,Math.min(82,g));return{url:a,dark:!0,bg:`hsl(${r}, ${o}%, 13%)`,surface:`hsl(${r}, ${Math.max(16,o-4)}%, 17%)`,surfaceHigh:`hsl(${r}, ${Math.max(16,o-2)}%, 22%)`,surfaceHighest:`hsl(${r}, ${o}%, 28%)`,accent:`hsl(${r}, ${m}%, 74%)`,onBg:`hsl(${r}, 20%, 92%)`,onMuted:`hsl(${r}, 14%, 72%)`,trackBg:`hsl(${r}, ${Math.max(18,Math.min(38,g))}%, 26%)`,outline:`hsla(${r}, ${o}%, 72%, 0.22)`,primaryContainer:`hsla(${r}, ${m}%, 58%, 0.28)`,onPrimaryContainer:`hsl(${r}, ${Math.min(88,m+10)}%, 90%)`}}let v=Math.max(24,Math.min(48,g)),b=Math.max(55,Math.min(80,g));return{url:a,dark:!1,bg:`hsl(${r}, ${v}%, 92%)`,surface:`hsl(${r}, ${Math.max(18,v-4)}%, 88%)`,surfaceHigh:`hsl(${r}, ${v}%, 84%)`,surfaceHighest:`hsl(${r}, ${v}%, 79%)`,accent:`hsl(${r}, ${b}%, 38%)`,onBg:`hsl(${r}, 25%, 14%)`,onMuted:`hsl(${r}, 18%, 34%)`,trackBg:`hsl(${r}, ${v}%, 80%)`,outline:`hsla(${r}, ${v}%, 28%, 0.2)`,primaryContainer:`hsla(${r}, ${b}%, 44%, 0.22)`,onPrimaryContainer:`hsl(${r}, ${b}%, 20%)`}}function D(t,a,n){if(!t){n(null);return}let d=`${a?"d":"l"}:${t}`;if(S.has(d)){n(S.get(d)??null);return}let s=new Image;ae(t)||(s.crossOrigin="anonymous"),s.onload=()=>{try{let p=ne(s,t,a);Y(d,p),n(p)}catch{Y(d,null),n(null)}},s.onerror=()=>{n(null)},s.src=t}function z(t){return t?[`--mp-bg: ${t.bg}`,`--mp-surface: ${t.surface}`,`--mp-surface-high: ${t.surfaceHigh}`,`--mp-surface-highest: ${t.surfaceHighest}`,`--mp-accent: ${t.accent}`,`--mp-on-bg: ${t.onBg}`,`--mp-on-muted: ${t.onMuted}`,`--mp-track-bg: ${t.trackBg}`,`--mp-outline: ${t.outline}`,`--mp-primary-container: ${t.primaryContainer}`,`--mp-on-primary-container: ${t.onPrimaryContainer}`].join("; "):""}var j={danger:4,warning:3,info:2,primary:2,success:1};function ie(t,a,n){let d=t?.states?.[a];if(d)return n?d.attributes?.[n]:d.state}function L(t,a){if(!t||Array.isArray(a.all)&&a.all.length>0&&!a.all.every(p=>L(t,p))||Array.isArray(a.any)&&a.any.length>0&&!a.any.some(p=>L(t,p)))return!1;if(!a.entity)return!!(Array.isArray(a.all)&&a.all.length>0||Array.isArray(a.any)&&a.any.length>0);let n=ie(t,a.entity,a.attribute);if(n===void 0)return!1;let d=String(n),s=d.toLowerCase();if(a.state!==void 0&&s!==String(a.state).toLowerCase()||Array.isArray(a.state_in)&&a.state_in.length>0&&!a.state_in.some(e=>String(e).toLowerCase()===s)||Array.isArray(a.state_not_in)&&a.state_not_in.length>0&&a.state_not_in.some(e=>String(e).toLowerCase()===s))return!1;if(a.above!==void 0||a.below!==void 0){let p=Number(n);if(!Number.isFinite(p)||a.above!==void 0&&!(p>a.above)||a.below!==void 0&&!(p<a.below))return!1}if(a.regex)try{if(!new RegExp(a.regex,"i").test(d))return!1}catch{return!1}return!0}function P(t,a){if(!t||!a)return 0;let n=t.states?.[a];if(!n)return 0;let d=Number(n.state);return Number.isFinite(d)?Math.max(0,Math.round(d)):0}function $(t,a,n){let d=null,s=-1;if(Array.isArray(a)&&t)for(let p of a){if((p.entity||Array.isArray(p.all)&&p.all.length>0||Array.isArray(p.any)&&p.any.length>0)&&!L(t,p))continue;let i=p.severity||"primary",c=j[i]??1,l=p.text;if(!l&&p.count_entity){let r=P(t,p.count_entity);r>0&&(l=r>99?"99+":String(r))}(!d||c>s)&&(s=c,d={show:!0,severity:i,color:p.color,text:l,icon:p.icon,pulse:p.pulse})}if(d){if(!d.text&&n){let p=P(t,n);p>0&&(d.text=p>99?"99+":String(p))}return d}if(n){let p=P(t,n);if(p>0)return{show:!0,severity:"primary",text:p>99?"99+":String(p)}}return{show:!1,severity:"primary"}}function F(t,a){let n=null,d=-1;for(let s of a){let p=$(t,s.badge_rules);if(!p.show)continue;let e=j[p.severity]??1;(!n||e>d)&&(d=e,n={show:!0,severity:p.severity,color:p.color,pulse:p.pulse})}return n||{show:!1,severity:"primary"}}function N(t,a){let n=t||"all";return n==="never"?!1:n==="all"?!0:n==="mobile"?a:!a}function oe(t,a){if(!Array.isArray(t.users)||t.users.length===0)return!0;let n=String(a?.user?.id||"").trim().toLowerCase(),d=String(a?.user?.name||"").trim().toLowerCase();return!n&&!d?!1:t.users.some(s=>{let p=String(s).trim().toLowerCase();return p&&(p===n||p===d)})}function re(t,a){return!(typeof t.min_width=="number"&&a<t.min_width||typeof t.max_width=="number"&&a>t.max_width)}function W(t){if(!Array.isArray(t))return[];let a=[];for(let n of t)if(typeof n=="string"){let d=n.trim();d&&a.push({entity_id:d,can_be_grouped:!0})}else n&&typeof n=="object"&&n.entity_id&&a.push({...n,entity_id:n.entity_id.trim(),can_be_grouped:n.can_be_grouped!==!1});return a}function U(t,a,n){let d=typeof t.mobile_breakpoint=="number"?t.mobile_breakpoint:768,s=n<d,p=t.style||"floating",e=t.position||"bottom",i=t.glass!==!1,c=t.show_labels!==!1,l=typeof t.mobile_max_routes=="number"?t.mobile_max_routes:5,r=t.more_label||"More",g=t.more_icon||"mdi:dots-horizontal",v=Array.isArray(t.exclude_views)?[...t.exclude_views]:[],b={enabled:t.auto_padding?.enabled!==!1,bottom_px:t.auto_padding?.bottom_px,top_px:t.auto_padding?.top_px,rail_px:t.auto_padding?.rail_px,offset_px:typeof t.auto_padding?.offset_px=="number"?t.auto_padding.offset_px:28},o=Array.isArray(t.routes)?t.routes.map(h=>({...h})):[],m=Array.isArray(t.standalone_buttons)?t.standalone_buttons.map(h=>({...h})):[],u=Array.isArray(t.accessory_actions)?t.accessory_actions.map(h=>({...h})):[],f=t.media_player||{},y=W(f.players),x={enabled:f.enabled!==void 0?f.enabled:y.length>0,show_on:f.show_on||"mobile",idle_mode:f.idle_mode||"quick_launch",quick_launch_label:f.quick_launch_label||"Music",quick_launch_icon:f.quick_launch_icon||"mdi:music-note",default_entity:f.default_entity,use_art_colors:f.use_art_colors!==!1,active_when:f.active_when||"playing",players:y,card_options:{...f.card_options||{}}};if(Array.isArray(t.profiles)){for(let h of t.profiles)if(h&&!(!oe(h,a)||!re(h,n))){if(h.style&&(p=h.style),h.position&&(e=h.position),h.glass!==void 0&&(i=h.glass),h.show_labels!==void 0&&(c=h.show_labels),h.mobile_max_routes!==void 0&&(l=h.mobile_max_routes),h.more_label&&(r=h.more_label),h.more_icon&&(g=h.more_icon),Array.isArray(h.exclude_views)&&(v=[...h.exclude_views]),h.auto_padding&&(b={...b,...h.auto_padding}),h.standalone_buttons&&(m=h.standalone_buttons.map(_=>({..._}))),h.accessory_actions&&(u=h.accessory_actions.map(_=>({..._}))),h.media_player){let _=h.media_player;_.enabled!==void 0&&(x.enabled=_.enabled),_.show_on&&(x.show_on=_.show_on),_.idle_mode&&(x.idle_mode=_.idle_mode),_.quick_launch_label&&(x.quick_launch_label=_.quick_launch_label),_.quick_launch_icon&&(x.quick_launch_icon=_.quick_launch_icon),_.default_entity&&(x.default_entity=_.default_entity),_.use_art_colors!==void 0&&(x.use_art_colors=_.use_art_colors),_.active_when&&(x.active_when=_.active_when),_.players&&(x.players=W(_.players)),_.card_options&&(x.card_options={...x.card_options,..._.card_options})}h.route_overrides&&(o=o.map(_=>{let w=_.id?h.route_overrides?.[_.id]:void 0,k=h.route_overrides?.[_.label.toLowerCase()],R=w||k;return R?{..._,...R}:_}))}}return o=o.filter(h=>!h.hidden),m=m.filter(h=>!h.hidden&&N(h.show_on,s)),u=u.filter(h=>!h.hidden&&N(h.show_on,s)),x.enabled=x.enabled&&x.players.length>0&&N(x.show_on,s),{enabled:t.enabled!==!1,isMobile:s,style:p,position:e,glass:i,showLabels:c,mobileMaxRoutes:l,moreLabel:r,moreIcon:g,hideInEditMode:t.hide_in_edit_mode!==!1,excludeViews:v,autoPadding:b,routes:o,standaloneButtons:m,mediaPlayer:x,accessoryActions:u}}function G(t){return t`
    :host {
      display: contents;
      font-family: var(--ha-font-family-body, var(--font-family, inherit));

      /* Material 3 Expressive Surface Hierarchy (Passable Family Parity) */
      --pn-surface-low: var(--md-sys-color-surface-container-low, rgba(128, 128, 128, 0.06));
      --pn-surface: var(--md-sys-color-surface-container, var(--ha-card-background, var(--card-background-color)));
      --pn-surface-high: var(--md-sys-color-surface-container-high, var(--secondary-background-color, rgba(128, 128, 128, 0.12)));
      --pn-surface-highest: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.18));
      --pn-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
      --pn-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      --pn-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));

      /* Material 3 Accent & Semantic Roles */
      --pn-primary: var(--md-sys-color-primary, var(--primary-color, #0284c7));
      --pn-on-primary: var(--md-sys-color-on-primary, var(--text-primary-color, #ffffff));
      --pn-primary-container: var(--md-sys-color-primary-container, color-mix(in srgb, var(--pn-primary) 18%, transparent));
      --pn-on-primary-container: var(--md-sys-color-on-primary-container, var(--pn-primary));
      --pn-secondary-container: var(--md-sys-color-secondary-container, color-mix(in srgb, var(--pn-primary) 14%, var(--pn-surface-high)));
      --pn-on-secondary-container: var(--md-sys-color-on-secondary-container, var(--pn-on-surface));

      --pn-danger: var(--md-sys-color-error, var(--error-color, #dc2626));
      --pn-warning: var(--warning-color, #ea580c);
      --pn-info: var(--info-color, var(--pn-primary));
      --pn-success: var(--success-color, #16a34a);

      /* Material 3 Expressive Shape Scale */
      --pn-radius-sheet: var(--md-sys-shape-corner-extra-large, 28px);
      --pn-radius-lg: var(--md-sys-shape-corner-large, 20px);
      --pn-radius-md: var(--md-sys-shape-corner-medium, 14px);
      --pn-radius-sm: var(--md-sys-shape-corner-small, 8px);
      --pn-radius-full: var(--md-sys-shape-corner-full, 9999px);

      /* Material 3 Expressive Spring Motion */
      --pn-spatial-fast: var(--md-sys-motion-expressive-spatial-fast, 350ms cubic-bezier(0.42, 1.67, 0.21, 0.9));
      --pn-spatial-default: var(--md-sys-motion-expressive-spatial-default, 500ms cubic-bezier(0.38, 1.21, 0.22, 1));
      --pn-effects-fast: var(--md-sys-motion-expressive-effects-fast, 150ms cubic-bezier(0.31, 0.94, 0.34, 1));
      --pn-effects-default: var(--md-sys-motion-expressive-effects-default, 200ms cubic-bezier(0.34, 0.8, 0.34, 1));
      --pn-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--pn-primary)));

      /* Glass / Shadow */
      --pn-glass-bg: color-mix(in srgb, var(--pn-surface) 82%, transparent);
      --pn-elev-shadow: 0 6px 24px rgba(0, 0, 0, 0.16), 0 1px 4px rgba(0, 0, 0, 0.08);
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button {
      font-family: inherit;
      background: none;
      border: none;
      color: inherit;
      cursor: pointer;
      padding: 0;
      margin: 0;
      -webkit-tap-highlight-color: transparent;
    }

    button:focus-visible {
      outline: var(--pn-focus-ring);
      outline-offset: 2px;
    }

    /* ============================================================
       Outer Fixed Dock Layer (below wallpanel screensaver 9999)
       ============================================================ */
    .pn-root {
      position: fixed;
      z-index: 5;
      pointer-events: none;
      display: flex;
      gap: 8px;
    }

    .pn-root.has-popover {
      z-index: 25;
    }

    .pn-root > * {
      pointer-events: auto;
    }

    /* --- Bottom position --- */
    .pn-root.pos-bottom {
      left: 0;
      right: 0;
      bottom: 0;
      flex-direction: column;
      align-items: center;
    }

    .pn-root.pos-bottom.style-floating {
      padding: 0 10px calc(10px + env(safe-area-inset-bottom, 0px));
    }

    .pn-root.pos-bottom.style-docked {
      padding: 0;
      gap: 0;
    }

    .pn-root.pos-bottom.style-docked .accessory-row {
      padding: 0 10px 8px;
    }

    /* --- Top position --- */
    .pn-root.pos-top {
      left: 0;
      right: 0;
      top: 0;
      flex-direction: column-reverse;
      align-items: center;
    }

    .pn-root.pos-top.style-floating {
      padding: calc(10px + env(safe-area-inset-top, 0px)) 10px 0;
    }

    .pn-root.pos-top.style-docked {
      padding: 0;
      gap: 0;
    }

    /* --- Left / Right rail --- */
    .pn-root.pos-left {
      left: 0;
      top: 0;
      bottom: 0;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
    }

    .pn-root.pos-left.style-floating {
      padding: 12px 0 12px 12px;
    }

    .pn-root.pos-left.style-docked {
      padding: 0;
      justify-content: stretch;
    }

    .pn-root.pos-right {
      right: 0;
      top: 0;
      bottom: 0;
      flex-direction: column;
      justify-content: center;
      align-items: flex-end;
    }

    .pn-root.pos-right.style-floating {
      padding: 12px 12px 12px 0;
    }

    .pn-root.pos-right.style-docked {
      padding: 0;
      justify-content: stretch;
    }

    /* ============================================================
       Dock Cluster Row (Nav segments + Standalone Buttons)
       ============================================================ */
    .dock-cluster {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      max-width: 100%;
    }

    .pos-left .dock-cluster,
    .pos-right .dock-cluster {
      flex-direction: column;
    }

    .style-docked.pos-bottom .dock-cluster,
    .style-docked.pos-top .dock-cluster {
      width: 100%;
      gap: 0;
      background: var(--pn-surface);
      border-top: 1px solid var(--pn-outline-variant);
      padding: 4px 6px calc(4px + env(safe-area-inset-bottom, 0px));
    }

    .style-docked.pos-top .dock-cluster {
      border-top: none;
      border-bottom: 1px solid var(--pn-outline-variant);
      padding: calc(4px + env(safe-area-inset-top, 0px)) 6px 4px;
    }

    .style-docked.pos-bottom.glass .dock-cluster,
    .style-docked.pos-top.glass .dock-cluster {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .style-docked.pos-left .dock-cluster,
    .style-docked.pos-right .dock-cluster {
      height: 100%;
      justify-content: center;
      background: var(--pn-surface);
      border-right: 1px solid var(--pn-outline-variant);
      padding: 10px 4px;
      gap: 6px;
    }

    .style-docked.pos-right .dock-cluster {
      border-right: none;
      border-left: 1px solid var(--pn-outline-variant);
    }

    /* ============================================================
       Segmented Pill Container
       ============================================================ */
    .nav-segment {
      position: relative;
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 5px 6px;
      border-radius: var(--pn-radius-full);
      background: var(--pn-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      max-width: 100%;
      overflow: hidden;
      transition: background var(--pn-effects-default), border-color var(--pn-effects-default);
    }

    .glass .nav-segment {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .pos-left .nav-segment,
    .pos-right .nav-segment {
      flex-direction: column;
      border-radius: var(--pn-radius-sheet);
      padding: 8px 6px;
      gap: 4px;
    }

    /* Docked mode flattens segments into a seamless bar with hairline dividers */
    .style-docked .nav-segment {
      background: transparent;
      border: none;
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      border-radius: 0;
      padding: 0 2px;
      flex: 1 1 auto;
      justify-content: space-around;
    }

    .style-docked.pos-left .nav-segment,
    .style-docked.pos-right .nav-segment {
      flex: 0 0 auto;
      padding: 2px 0;
    }

    .segment-divider {
      flex-shrink: 0;
      background: var(--pn-outline-variant);
      width: 1px;
      height: 28px;
      margin: 0 4px;
    }

    .pos-left .segment-divider,
    .pos-right .segment-divider {
      width: 32px;
      height: 1px;
      margin: 4px 0;
    }

    /* ============================================================
       Individual Navigation Item (M3 Expressive Pill Indicator)
       ============================================================ */
    .nav-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-width: 56px;
      min-height: 48px;
      padding: 4px 6px;
      border-radius: var(--pn-radius-full);
      color: var(--pn-on-surface-variant);
      overflow: hidden;
      flex-shrink: 0;
      transition: color var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .pos-left .nav-item,
    .pos-right .nav-item {
      width: 64px;
      min-width: 64px;
      min-height: 52px;
      padding: 6px 4px;
      border-radius: var(--pn-radius-lg);
    }

    .nav-item:hover {
      color: var(--pn-on-surface);
    }

    .nav-item:active {
      transform: scale(0.94);
    }

    .nav-item.active {
      color: var(--pn-on-primary-container);
    }

    .nav-pill-indicator {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 28px;
      border-radius: var(--pn-radius-full);
      background: transparent;
      transition:
        background var(--pn-effects-default),
        width var(--pn-spatial-fast),
        transform var(--pn-spatial-fast);
    }

    .nav-item.active .nav-pill-indicator {
      width: 52px;
      background: var(--pn-primary-container);
    }

    .nav-item:hover:not(.active) .nav-pill-indicator {
      background: color-mix(in srgb, var(--pn-on-surface) 8%, transparent);
    }

    .nav-item ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .nav-label {
      font-size: 11px;
      line-height: 1.15;
      font-weight: 600;
      max-width: 64px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      letter-spacing: 0.01em;
    }

    .nav-item.no-label .nav-pill-indicator {
      height: 36px;
    }

    /* ============================================================
       Standalone Segmented Buttons (e.g., Open 3D Model FAB)
       ============================================================ */
    .standalone-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-width: 52px;
      height: 52px;
      padding: 0 14px;
      border-radius: var(--pn-radius-full);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      background: var(--pn-surface);
      color: var(--pn-on-surface);
      font-size: 12px;
      font-weight: 600;
      overflow: hidden;
      flex-shrink: 0;
      transition:
        transform var(--pn-spatial-fast),
        border-radius var(--pn-spatial-fast),
        background var(--pn-effects-fast),
        color var(--pn-effects-fast);
    }

    .standalone-btn.icon-only {
      width: 52px;
      padding: 0;
    }

    .standalone-btn.variant-tonal {
      background: var(--pn-secondary-container);
      color: var(--pn-on-secondary-container);
      border-color: color-mix(in srgb, var(--pn-primary) 26%, transparent);
    }

    .standalone-btn.variant-primary {
      background: var(--pn-primary);
      color: var(--pn-on-primary);
      border-color: transparent;
    }

    .glass .standalone-btn.variant-surface {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .style-docked .standalone-btn {
      box-shadow: none;
      height: 44px;
      min-width: 44px;
    }

    .style-docked .standalone-btn.icon-only {
      width: 44px;
    }

    .standalone-btn:active {
      transform: scale(0.93);
      border-radius: var(--pn-radius-lg);
    }

    .standalone-btn ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .standalone-group {
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 5px 6px;
      border-radius: var(--pn-radius-full);
      background: var(--pn-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
    }

    .glass .standalone-group {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .pos-left .standalone-group,
    .pos-right .standalone-group {
      flex-direction: column;
      border-radius: var(--pn-radius-sheet);
      padding: 6px;
    }

    .standalone-group .standalone-btn {
      box-shadow: none;
      border: none;
      height: 44px;
      min-width: 44px;
    }

    .standalone-group .standalone-btn.icon-only {
      width: 44px;
    }

    /* ============================================================
       Severity Badges
       ============================================================ */
    .badge-dot {
      position: absolute;
      top: 1px;
      right: 4px;
      min-width: 10px;
      height: 10px;
      padding: 0 3px;
      border-radius: var(--pn-radius-full);
      border: 1.5px solid var(--pn-surface);
      background: var(--pn-primary);
      color: var(--pn-on-primary);
      font-size: 10px;
      line-height: 1;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    .badge-dot.has-text {
      top: -2px;
      right: 0;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
    }

    .badge-dot.sev-danger {
      background: var(--pn-danger);
      color: #ffffff;
    }

    .badge-dot.sev-warning {
      background: var(--pn-warning);
      color: #ffffff;
    }

    .badge-dot.sev-info,
    .badge-dot.sev-primary {
      background: var(--pn-info);
      color: #ffffff;
    }

    .badge-dot.sev-success {
      background: var(--pn-success);
      color: #ffffff;
    }

    .badge-dot.pulse {
      animation: pnPulse 1.8s ease-in-out infinite;
    }

    @keyframes pnPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.18); }
    }

    /* ============================================================
       Detached Accessory Row (Mini-Player Pill + Quick-Sheet Icons)
       ============================================================ */
    .accessory-row {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      max-width: min(520px, calc(100vw - 20px));
    }

    .media-pill {
      position: relative;
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 8px 6px 6px;
      min-height: 48px;
      border-radius: var(--pn-radius-full);
      background: var(--mp-surface, var(--pn-surface));
      color: var(--mp-on-bg, var(--pn-on-surface));
      border: 1px solid var(--mp-outline, var(--pn-outline-variant));
      box-shadow: var(--pn-elev-shadow);
      overflow: hidden;
      cursor: pointer;
      transition:
        background var(--pn-effects-default),
        color var(--pn-effects-default),
        border-color var(--pn-effects-default),
        transform var(--pn-spatial-fast);
    }

    .glass .media-pill:not(.has-art-palette) {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .media-pill.quick-launch {
      flex: 0 1 auto;
      padding: 6px 14px 6px 8px;
      min-height: 46px;
    }

    .media-pill:active {
      transform: scale(0.98);
    }

    .media-thumb {
      width: 36px;
      height: 36px;
      border-radius: var(--pn-radius-full);
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
    }

    .media-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .media-thumb ha-icon {
      --mdc-icon-size: 18px;
    }

    .media-meta {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .media-title {
      font-size: 12px;
      line-height: 1.2;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .media-sub {
      font-size: 11px;
      line-height: 1.2;
      color: var(--mp-on-muted, var(--pn-on-surface-variant));
      display: flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .zone-chip {
      font-size: 10px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: var(--pn-radius-full);
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      transition: transform var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    button.zone-chip:active {
      transform: scale(0.92);
    }

    .media-dots {
      display: flex;
      align-items: center;
      gap: 3px;
      margin-top: 2px;
    }

    .media-dot {
      width: 4px;
      height: 4px;
      border-radius: 9999px;
      background: color-mix(in srgb, var(--mp-on-muted, var(--pn-on-surface-variant)) 42%, transparent);
      transition: width var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    .media-dot.active {
      width: 12px;
      background: var(--mp-accent, var(--pn-primary));
    }

    /* ============================================================
       Perpendicular Popovers (More Navbar Expansion & Zone Switcher)
       ============================================================ */
    .popover-scrim {
      position: fixed;
      inset: 0;
      z-index: 20;
      background: transparent;
    }

    .more-popover {
      position: absolute;
      z-index: 25;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 8px 6px;
      border-radius: var(--pn-radius-sheet);
      background: var(--pn-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      transform-origin: bottom right;
      animation: pnPopoverIn 240ms cubic-bezier(0.38, 1.21, 0.22, 1);
    }

    .glass .more-popover {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .pos-bottom .more-popover {
      bottom: calc(100% + 10px);
      right: 0;
      flex-direction: column;
      transform-origin: bottom right;
    }

    .pos-top .more-popover {
      top: calc(100% + 10px);
      right: 0;
      flex-direction: column;
      transform-origin: top right;
    }

    .pos-left .more-popover {
      left: calc(100% + 10px);
      bottom: 0;
      flex-direction: row;
      transform-origin: bottom left;
    }

    .pos-right .more-popover {
      right: calc(100% + 10px);
      bottom: 0;
      flex-direction: row;
      transform-origin: bottom right;
    }

    .more-popover .nav-item {
      width: 68px;
      min-width: 68px;
      min-height: 52px;
      padding: 6px 4px;
      border-radius: var(--pn-radius-lg);
    }

    @keyframes pnPopoverIn {
      from { opacity: 0; transform: scale(0.86) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    .zone-popover {
      position: absolute;
      z-index: 25;
      left: 0;
      right: 0;
      bottom: calc(100% + 10px);
      padding: 8px;
      border-radius: var(--pn-radius-sheet);
      background: var(--mp-surface, var(--pn-surface));
      color: var(--mp-on-bg, var(--pn-on-surface));
      border: 1px solid var(--mp-outline, var(--pn-outline-variant));
      box-shadow: var(--pn-elev-shadow);
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 280px;
      overflow-y: auto;
      transform-origin: bottom center;
      animation: pnPopoverIn 240ms cubic-bezier(0.38, 1.21, 0.22, 1);
    }

    .glass .zone-popover:not(.has-art-palette) {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .zone-popover-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 8px;
      border-radius: var(--pn-radius-lg);
      text-align: left;
      transition: background var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .zone-popover-row:hover {
      background: color-mix(in srgb, currentColor 8%, transparent);
    }

    .zone-popover-row.active {
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-on-primary-container, var(--pn-on-primary-container));
    }

    .zone-popover-thumb {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, currentColor 12%, transparent);
    }

    .zone-popover-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .zone-popover-meta {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    .zone-popover-name {
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .zone-popover-track {
      font-size: 11px;
      opacity: 0.78;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .media-ctrl-btn {
      width: 34px;
      height: 34px;
      border-radius: var(--pn-radius-full);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--mp-on-muted, var(--pn-on-surface-variant));
      transition: background var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .media-ctrl-btn.primary {
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
    }

    .media-ctrl-btn:hover {
      background: color-mix(in srgb, currentColor 12%, transparent);
    }

    .media-ctrl-btn ha-icon {
      --mdc-icon-size: 18px;
      display: flex;
    }

    .media-progress-bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: color-mix(in srgb, var(--mp-on-bg, var(--pn-on-surface)) 12%, transparent);
      pointer-events: none;
    }

    .media-progress-fill {
      height: 100%;
      background: var(--mp-accent, var(--pn-primary));
      transition: width 300ms linear;
    }

    .accessory-btn {
      position: relative;
      width: 46px;
      height: 46px;
      border-radius: var(--pn-radius-full);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: var(--pn-surface);
      color: var(--pn-on-surface);
      border: 1px solid var(--pn-outline-variant);
      box-shadow: var(--pn-elev-shadow);
      transition: transform var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    .glass .accessory-btn {
      background: var(--pn-glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .accessory-btn:active {
      transform: scale(0.92);
    }

    .accessory-btn ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .accessory-btn .badge-dot {
      top: 0;
      right: 0;
    }

    /* ============================================================
       Native M3 Expressive Bottom Sheet (Zero-Scroll Media & Cards)
       ============================================================ */
    .popup-backdrop {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(0, 0, 0, 0.52);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      animation: pnFadeIn 180ms ease-out;
    }

    @media (min-width: 768px) {
      .popup-backdrop {
        align-items: center;
        padding: 20px;
      }
    }

    @keyframes pnFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes pnSlideUp {
      from { transform: translateY(48px); opacity: 0.75; }
      to { transform: translateY(0); opacity: 1; }
    }

    .popup-sheet {
      width: 100%;
      max-width: 560px;
      max-height: min(88dvh, 720px);
      background: var(--mp-bg, var(--pn-surface));
      color: var(--mp-on-bg, var(--pn-on-surface));
      border-radius: var(--pn-radius-sheet) var(--pn-radius-sheet) 0 0;
      border: 1px solid var(--mp-outline, var(--pn-outline-variant));
      border-bottom: none;
      box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.32);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding-bottom: env(safe-area-inset-bottom, 0px);
      animation: pnSlideUp 280ms cubic-bezier(0.32, 1.15, 0.3, 1);
    }

    .popup-sheet.fill-height {
      height: min(90dvh, 740px);
      max-height: calc(100dvh - 12px);
    }

    @media (min-width: 768px) {
      .popup-sheet {
        max-width: 680px;
        border-radius: var(--pn-radius-sheet);
        border-bottom: 1px solid var(--mp-outline, var(--pn-outline-variant));
      }
      .popup-sheet.fill-height {
        max-width: 820px;
        height: min(84dvh, 720px);
      }
    }

    .sheet-drag-handle {
      width: 100%;
      display: flex;
      justify-content: center;
      padding: 8px 0 4px;
      flex-shrink: 0;
      touch-action: none;
    }

    .sheet-drag-handle::after {
      content: "";
      width: 36px;
      height: 4px;
      border-radius: var(--pn-radius-full);
      background: currentColor;
      opacity: 0.28;
    }

    .popup-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 14px 10px;
      border-bottom: 1px solid var(--mp-outline, var(--pn-outline-variant));
      flex-shrink: 0;
      touch-action: none;
    }

    .close-button {
      width: 38px;
      height: 38px;
      border-radius: var(--pn-radius-full);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: var(--mp-surface-high, var(--pn-surface-high));
      color: var(--mp-on-bg, var(--pn-on-surface));
      transition: background var(--pn-effects-fast), transform var(--pn-spatial-fast);
    }

    .close-button:hover {
      background: var(--mp-surface-highest, var(--pn-surface-highest));
    }

    .close-button:active {
      transform: scale(0.92);
    }

    .close-button ha-icon {
      --mdc-icon-size: 20px;
      display: flex;
    }

    .popup-title-stack {
      flex: 1 1 auto;
      min-width: 0;
    }

    .popup-title-stack h3 {
      margin: 0;
      font-size: 16px;
      line-height: 1.25;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-subtitle {
      font-size: 12px;
      color: var(--mp-on-muted, var(--pn-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-header-action {
      height: 34px;
      padding: 0 12px;
      border-radius: var(--pn-radius-full);
      background: var(--mp-primary-container, var(--pn-primary-container));
      color: var(--mp-accent, var(--pn-on-primary-container));
      font-size: 12px;
      font-weight: 600;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .popup-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 12px 14px 16px;
      overscroll-behavior: contain;
    }

    .popup-body.fill-height {
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .sheet-card-mount {
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }

    .sheet-card-mount > * {
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
    }

    /* More Routes Sheet Grid */
    .more-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .more-tile {
      position: relative;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: var(--pn-radius-lg);
      background: var(--pn-surface-high);
      border: 1px solid var(--pn-outline-variant);
      color: var(--pn-on-surface);
      text-align: left;
      transition: transform var(--pn-spatial-fast), background var(--pn-effects-fast);
    }

    .more-tile.active {
      background: var(--pn-primary-container);
      color: var(--pn-on-primary-container);
      border-color: color-mix(in srgb, var(--pn-primary) 35%, transparent);
    }

    .more-tile:active {
      transform: scale(0.96);
    }

    .more-tile ha-icon {
      --mdc-icon-size: 22px;
      flex-shrink: 0;
    }

    .more-tile-label {
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Reduced Motion Accessibility */
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `}function A(t){return(t||"").split("?")[0].split("#")[0].replace(/\/+$/,"")||"/"}function K(t,a){let n=A(a);if(t.url&&A(t.url)===n)return!0;if(Array.isArray(t.match_paths)){for(let d of t.match_paths)if(A(d)===n)return!0}if(Array.isArray(t.match_prefixes))for(let d of t.match_prefixes){let s=A(d);if(s!=="/"&&(n===s||n.startsWith(s+"/")))return!0}return!1}function se(t,a){let n=t?.states?.[a.entity_id],d=n?.attributes||{},s=a.ma_entity_id||(t?.states?.[`${a.entity_id}_ma`]?`${a.entity_id}_ma`:null),e=(s?t?.states?.[s]:void 0)?.attributes||{},i=n?.state||"unavailable",c=Array.isArray(d.group_members)?d.group_members:[],l=c.length>1&&c[0]!==a.entity_id,r=String(d.media_title||e.media_title||"").trim(),g=String(d.media_artist||e.media_artist||"").trim(),v=String(a.name||d.friendly_name||a.entity_id.replace(/^media_player\./,"")),b=String(d.entity_picture_local||d.entity_picture||e.entity_picture_local||e.entity_picture||""),o=b&&t?.hassUrl&&b.startsWith("/")?t.hassUrl(b):b,m=typeof d.media_duration=="number"&&d.media_duration>0?d.media_duration:typeof e.media_duration=="number"&&e.media_duration>0?e.media_duration:0,u=typeof d.media_position=="number"?d.media_position:typeof e.media_position=="number"?e.media_position:0,f=typeof d.media_position_updated_at=="string"?d.media_position_updated_at:typeof e.media_position_updated_at=="string"?e.media_position_updated_at:null;return{config:a,entityId:a.entity_id,maEntityId:s,name:v,state:i,isPlaying:i==="playing",isPaused:i==="paused",isGroupChild:l,title:r||(i==="playing"?"Playing":i==="paused"?"Paused":v),subtitle:g||v,artworkUrl:o,duration:m,position:u,positionUpdatedAt:f}}function le(t){if(!t||t.duration<=0)return 0;let a=t.position;if(t.isPlaying&&t.positionUpdatedAt){let n=new Date(t.positionUpdatedAt).getTime();Number.isFinite(n)&&(a=a+Math.max(0,(Date.now()-n)/1e3))}return Math.max(0,Math.min(100,a/t.duration*100))}function X(t){var s;let{LitElement:a,html:n,css:d}=t;return s=class extends a{constructor(){super(),this.hass=void 0,this.config=void 0,this.activePath=typeof window<"u"?window.location.pathname:"/",this._viewportWidth=typeof window<"u"?window.innerWidth:1024,this._activeSheet=null,this._activeSheetAction=null,this._moreOpen=!1,this._zonePickerOpen=!1,this._manualSpeakerId=null,this._artworkPalette=null,this._progressTick=0,this._mountedCard=null,this._mountedCardKey="",this._lastArtKey="",this._progressTimer=null,this._resizeHandler=null,this._locationHandler=null,this._keyHandler=null,this._dockObserver=null,this._observedRootEl=null,this._touchStartX=null,this._touchStartY=null,this._mediaSwiped=!1,this._dragStartY=null,this._dragStartX=null,this._dragStartTime=0,this._dragCurrentY=0,this._dragFromHandle=!1,this._isDraggingSheet=!1,this._dragTouchMoveBound=null,this._holdTimer=null,this._holdFired=!1,this._lastMetricsKey=""}connectedCallback(){super.connectedCallback(),this._viewportWidth=window.innerWidth,this.activePath=window.location.pathname,this._resizeHandler=()=>{Math.abs(window.innerWidth-this._viewportWidth)>=2&&(this._viewportWidth=window.innerWidth,this.requestUpdate())},this._locationHandler=()=>{this.activePath=window.location.pathname,this.requestUpdate()},this._keyHandler=e=>{if(e.key==="Escape")if(this._activeSheet){if(this._hasOpenNestedPopup())return;this._closeSheet()}else(this._moreOpen||this._zonePickerOpen)&&(this._moreOpen=!1,this._zonePickerOpen=!1)},window.addEventListener("resize",this._resizeHandler,{passive:!0}),window.addEventListener("location-changed",this._locationHandler),window.addEventListener("popstate",this._locationHandler),window.addEventListener("keydown",this._keyHandler),this._progressTimer=window.setInterval(()=>{this._getEffectivePlayersInfo().active?.isPlaying&&(this._progressTick+=1)},2e3)}disconnectedCallback(){super.disconnectedCallback(),this._resizeHandler&&window.removeEventListener("resize",this._resizeHandler),this._locationHandler&&(window.removeEventListener("location-changed",this._locationHandler),window.removeEventListener("popstate",this._locationHandler)),this._keyHandler&&window.removeEventListener("keydown",this._keyHandler),this._progressTimer!==null&&(clearInterval(this._progressTimer),this._progressTimer=null),this._holdTimer!==null&&(clearTimeout(this._holdTimer),this._holdTimer=null),this._dockObserver&&(this._dockObserver.disconnect(),this._dockObserver=null,this._observedRootEl=null)}_getEffective(){return this.config?U(this.config,this.hass,this._viewportWidth):null}_getEffectivePlayersInfo(){let e=this._getEffective();if(!e||!e.mediaPlayer.enabled||e.mediaPlayer.players.length===0)return{players:[],activePlayers:[],active:null,playingCount:0,hasAnyActive:!1};let i=e.mediaPlayer.players.map(u=>se(this.hass,u)),c=e.mediaPlayer.active_when,l=u=>c==="playing_or_paused"?u.isPlaying||u.isPaused:u.isPlaying,g=i.filter(u=>u.isPlaying&&!u.isGroupChild).length||i.filter(u=>u.isPlaying).length,v=i.some(l),b=i.filter(u=>l(u)&&!u.isGroupChild),o=b.length>0?b:i.filter(l),m=null;if(this._manualSpeakerId){let u=i.find(f=>f.entityId===this._manualSpeakerId);u&&(l(u)||!v)&&(m=u)}return m||(m=i.find(u=>l(u)&&!u.isGroupChild)||null),m||(m=i.find(l)||null),!m&&e.mediaPlayer.default_entity&&(m=i.find(u=>u.entityId===e.mediaPlayer.default_entity)||null),m||(m=i[0]||null),{players:i,activePlayers:o,active:m,playingCount:g,hasAnyActive:v}}_syncArtworkPalette(){let e=this._getEffective(),i=this._getEffectivePlayersInfo(),c=e?.mediaPlayer.use_art_colors!==!1,l=this.hass?.themes?.darkMode!==!1,r=c&&i.hasAnyActive&&i.active?.artworkUrl?i.active.artworkUrl:"",g=`${l?"d":"l"}:${r}`;if(g!==this._lastArtKey){if(this._lastArtKey=g,!r){this._artworkPalette=null;return}D(r,l,v=>{this._lastArtKey===g&&(this._artworkPalette=v)})}}_emitMetrics(){let e=this._getEffective();if(!e)return;let i=this.shadowRoot?.querySelector(".pn-root"),c=0,l=0,r=0,g=e.autoPadding.offset_px??28;if(e.autoPadding.enabled&&i){let b=i.getBoundingClientRect();e.position==="bottom"?c=e.autoPadding.bottom_px??Math.ceil(b.height+g):e.position==="top"?l=e.autoPadding.top_px??Math.ceil(b.height+g):r=e.autoPadding.rail_px??Math.ceil(b.width+16)}let v=`${e.position}|${e.style}|${c}|${l}|${r}`;v!==this._lastMetricsKey&&(this._lastMetricsKey=v,this.dispatchEvent(new CustomEvent("passable-navbar-metrics",{bubbles:!0,composed:!0,detail:{position:e.position,style:e.style,bottomPx:c,topPx:l,railPx:r}})))}_observeDockSize(){if(typeof ResizeObserver>"u")return;let e=this.shadowRoot?.querySelector(".pn-root");!e||e===this._observedRootEl||(this._dockObserver?this._observedRootEl&&this._dockObserver.unobserve(this._observedRootEl):this._dockObserver=new ResizeObserver(()=>this._emitMetrics()),this._dockObserver.observe(e),this._observedRootEl=e)}_bindSheetDragListeners(){let e=this.shadowRoot?.querySelector(".popup-sheet");if(!e||e.__pnDragBound)return;e.__pnDragBound=!0;let i=o=>{let m=o.composedPath?o.composedPath():[];for(let u of m){if(u===e)break;if(!(u instanceof HTMLElement))continue;let f=u.tagName;if(f==="BUTTON"||f==="INPUT"||f==="SELECT"||f==="TEXTAREA"||f==="A"||u.classList?.contains("dimmer-range")||u.classList?.contains("slider-track")||u.getAttribute("role")==="slider")return!0}return!1},c=e.querySelector(":scope > .sheet-drag-handle"),l=e.querySelector(":scope > .popup-header"),r=o=>{let m=o.composedPath?o.composedPath():[];for(let u of m){if(u===e)break;if(u===c||u===l)return!0}return!1},g=o=>{let m=o.composedPath?o.composedPath():[];for(let u of m){if(u===e)break;if(u instanceof HTMLElement&&(u.classList?.contains("popup-overlay")||u.classList?.contains("popup-content")||u.getAttribute("role")==="dialog"||u.getAttribute("aria-modal")==="true"))return!0}return!1},v=o=>{let m=o.composedPath?o.composedPath():[];for(let f of m){if(f===e)break;if(f instanceof HTMLElement){let y=f.scrollTop;if(typeof y=="number"&&y>1)return!1}}let u=e.querySelector(".popup-body");return!(u&&u.scrollTop>1)},b=()=>{if(this._dragStartY===null)return;let o=this._dragCurrentY,m=Math.max(1,Date.now()-this._dragStartTime),u=o/m,f=this._isDraggingSheet;this._dragStartY=null,this._dragStartX=null,this._dragCurrentY=0,this._dragFromHandle=!1,this._isDraggingSheet=!1;let y=this.shadowRoot?.querySelector(".popup-backdrop");f&&(o>80||u>.45?(e.style.transition="transform 180ms cubic-bezier(0.32, 0, 0.67, 0)",e.style.transform="translateY(100%)",y&&(y.style.transition="opacity 180ms ease-out",y.style.opacity="0"),window.setTimeout(()=>this._closeSheet(),175)):(e.style.transition="transform 240ms cubic-bezier(0.32, 1.15, 0.3, 1)",e.style.transform="",y&&(y.style.transition="opacity 200ms ease-out",y.style.opacity=""),window.setTimeout(()=>{e&&(e.style.transition=""),y&&(y.style.transition="")},250)))};e.addEventListener("touchstart",o=>{if(o.touches.length!==1||g(o)||i(o))return;let m=r(o);!m&&!v(o)||(this._dragStartY=o.touches[0].clientY,this._dragStartX=o.touches[0].clientX,this._dragStartTime=Date.now(),this._dragCurrentY=0,this._dragFromHandle=m,this._isDraggingSheet=!1)},{passive:!0}),e.addEventListener("touchmove",o=>{if(this._dragStartY===null||this._dragStartX===null||o.touches.length!==1)return;let m=o.touches[0].clientY-this._dragStartY,u=o.touches[0].clientX-this._dragStartX;if(!this._isDraggingSheet){if(m<0){this._dragStartY=null;return}let x=this._dragFromHandle?6:12,h=this._dragFromHandle?1:1.3;if(m>x&&m>Math.abs(u)*h){if(!this._dragFromHandle&&!v(o)){this._dragStartY=null;return}this._isDraggingSheet=!0}else if(Math.abs(u)>16){this._dragStartY=null;return}else return}o.cancelable&&o.preventDefault();let f=Math.max(0,m);this._dragCurrentY=f,e.style.transition="none",e.style.transform=`translateY(${f}px)`;let y=this.shadowRoot?.querySelector(".popup-backdrop");y&&(y.style.transition="none",y.style.opacity=String(Math.max(.15,1-f/420)))},{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0})}updated(){this._syncArtworkPalette(),this._syncSheetCard(),this._observeDockSize(),this._bindSheetDragListeners(),this._emitMetrics()}_openSheet(e,i){this._moreOpen=!1,this._zonePickerOpen=!1,this._activeSheet=e,this._activeSheetAction=i||null,this._mountedCardKey=""}_hasOpenNestedPopup(){let e=this._mountedCard?.shadowRoot;return e?!!e.querySelector('.popup-overlay, [role="dialog"][aria-modal="true"]'):!1}_closeSheet(){this._activeSheet=null,this._activeSheetAction=null,this._mountedCard=null,this._mountedCardKey="",this._isDraggingSheet=!1,this._dragStartY=null}_buildMediaCardConfig(e){return{type:"custom:passable-media-player-card",layout:"hub",mode:"in-card",height:"100%",entity_id:this._getEffectivePlayersInfo().active?.entityId||e.mediaPlayer.default_entity||e.mediaPlayer.players[0]?.entity_id,use_art_colors:e.mediaPlayer.use_art_colors,media_players:e.mediaPlayer.players,options:{player_is_active_when:e.mediaPlayer.active_when,show_volume_step_buttons:!0,transparent_background_on_home:!1,...e.mediaPlayer.card_options||{}}}}async _syncSheetCard(){let e=this.shadowRoot?.querySelector(".sheet-card-mount");if(!e||!this._activeSheet)return;let i=this._getEffective();if(!i)return;let c=null,l="";if(this._activeSheet==="media"?(c=this._buildMediaCardConfig(i),l=`media:${String(c.entity_id||"")}`):this._activeSheet==="card"&&this._activeSheetAction?.card&&(c=this._activeSheetAction.card,l=`card:${JSON.stringify(c)}`),!c)return;if(this._mountedCard&&this._mountedCardKey===l){this.hass&&(this._mountedCard.hass=this.hass),e.contains(this._mountedCard)||(e.innerHTML="",e.appendChild(this._mountedCard));return}this._mountedCardKey=l;let r=null;try{window.loadCardHelpers&&(r=(await window.loadCardHelpers()).createCardElement(c))}catch{r=null}if(!r){let v=String(c.type||""),b=v.startsWith("custom:")?v.slice(7):v;if(b){let o=document.createElement(b);typeof o.setConfig=="function"&&o.setConfig(c),r=o}}if(!r||this._mountedCardKey!==l)return;(this._activeSheet==="media"||this._activeSheetAction?.fill_height)&&(r.style.display="block",r.style.width="100%",r.style.height="100%"),this.hass&&(r.hass=this.hass),this._mountedCard=r;let g=this.shadowRoot?.querySelector(".sheet-card-mount");g&&(g.innerHTML="",g.appendChild(r))}_handleSheetCustomEvent(e){let i=e;if(e.type==="ll-custom"){i.detail?.browser_mod?.service==="browser_mod.close_popup"&&(e.stopPropagation(),this._closeSheet());return}(e.type==="close-dialog"||e.type==="passable-sheet-close"||e.type==="browser_mod.close_popup")&&(e.stopPropagation(),this._closeSheet())}_cycleSpeaker(e,i){i?.stopPropagation();let c=this._getEffectivePlayersInfo(),l=c.activePlayers.length>1?c.activePlayers:c.players;if(l.length<=1)return;let r=l.findIndex(v=>v.entityId===c.active?.entityId),g=((r>=0?r:0)+e+l.length)%l.length;this._manualSpeakerId=l[g].entityId}_selectSpeaker(e,i){i?.stopPropagation(),this._manualSpeakerId=e,this._zonePickerOpen=!1}_togglePlayPause(e,i){if(e.stopPropagation(),!this.hass)return;let c=i||this._getEffectivePlayersInfo().active?.entityId;c&&this.hass.callService("media_player","media_play_pause",{entity_id:c})}_startHold(e){this._holdFired=!1,e&&(this._holdTimer!==null&&clearTimeout(this._holdTimer),this._holdTimer=window.setTimeout(()=>{this._holdFired=!0,C(this,this.hass,e,i=>this._openSheet("card",i))},480))}_cancelHold(){this._holdTimer!==null&&(clearTimeout(this._holdTimer),this._holdTimer=null)}_onRouteClick(e){if(this._holdFired){this._holdFired=!1;return}this._moreOpen=!1,this._zonePickerOpen=!1,e.tap_action?C(this,this.hass,e.tap_action,i=>this._openSheet("card",i)):e.url&&T(e.url)}_renderBadge(e){if(!e.show)return"";let i=e.color?`background:${e.color};`:"",c=["badge-dot",`sev-${e.severity}`,e.text?"has-text":"",e.pulse?"pulse":""].filter(Boolean).join(" ");return n`<span class="${c}" style="${i}">${e.text||""}</span>`}_renderStandaloneButton(e){let i=$(this.hass,e.badge_rules,e.count_entity),c=P(this.hass,e.count_entity);if(e.hide_when_zero&&c===0&&!i.show)return"";let r=["standalone-btn",`variant-${e.variant||"tonal"}`,e.label?"":"icon-only"].filter(Boolean).join(" ");return n`
        <button
          class="${r}"
          title="${e.tooltip||e.label||""}"
          aria-label="${e.label||e.tooltip||"Action"}"
          @pointerdown=${()=>this._startHold(e.hold_action)}
          @pointerup=${()=>this._cancelHold()}
          @pointerleave=${()=>this._cancelHold()}
          @click=${()=>{if(this._holdFired){this._holdFired=!1;return}C(this,this.hass,e.tap_action,g=>this._openSheet("card",g))}}
        >
          <ha-ripple></ha-ripple>
          <ha-icon icon="${e.icon}"></ha-icon>
          ${e.label?n`<span>${e.label}</span>`:""}
          ${this._renderBadge(i)}
        </button>
      `}_renderStandaloneSlots(e){if(!e.length)return"";let i=new Map,c=[];for(let l of e)if(l.group){if(!i.has(l.group)){let r=[];i.set(l.group,r),c.push({type:"group",btns:r})}i.get(l.group).push(l)}else c.push({type:"single",btn:l});return c.map(l=>l.type==="single"?this._renderStandaloneButton(l.btn):n`<div class="standalone-group">${l.btns.map(r=>this._renderStandaloneButton(r))}</div>`)}_renderNavItem(e,i){let c=K(e,this.activePath),l=$(this.hass,e.badge_rules),r=c&&e.active_icon?e.active_icon:e.icon;return n`
        <button
          class="nav-item ${c?"active":""} ${i?"":"no-label"}"
          aria-label="${e.label}"
          aria-current="${c?"page":"false"}"
          @pointerdown=${()=>this._startHold(e.hold_action)}
          @pointerup=${()=>this._cancelHold()}
          @pointerleave=${()=>this._cancelHold()}
          @click=${()=>this._onRouteClick(e)}
        >
          <ha-ripple></ha-ripple>
          <span class="nav-pill-indicator">
            <ha-icon icon="${r}"></ha-icon>
            ${this._renderBadge(l)}
          </span>
          ${i?n`<span class="nav-label">${e.label}</span>`:""}
        </button>
      `}_renderAccessoryRow(e){let i=this._getEffectivePlayersInfo(),c=e.mediaPlayer.enabled&&(i.hasAnyActive||e.mediaPlayer.idle_mode!=="hide"),l=e.accessoryActions.filter(o=>o.hide_when_zero?$(this.hass,o.badge_rules,o.count_entity).show||P(this.hass,o.count_entity)>0:!0);if(!c&&l.length===0)return"";let r=e.mediaPlayer.use_art_colors&&i.hasAnyActive?z(this._artworkPalette):"",g=!i.hasAnyActive&&e.mediaPlayer.idle_mode==="quick_launch",v=le(i.active),b=i.activePlayers.length>1;return n`
        <div class="accessory-row">
          ${this._zonePickerOpen&&b?n`
                <div
                  class="zone-popover ${this._artworkPalette?"has-art-palette":""}"
                  style="${r}"
                  role="menu"
                  aria-label="Active Speakers"
                >
                  ${i.activePlayers.map(o=>{let m=o.entityId===i.active?.entityId;return n`
                      <div
                        class="zone-popover-row ${m?"active":""}"
                        role="menuitem"
                        tabindex="0"
                        @click=${u=>this._selectSpeaker(o.entityId,u)}
                      >
                        <span class="zone-popover-thumb">
                          ${o.artworkUrl?n`<img src="${o.artworkUrl}" alt="" />`:n`<ha-icon icon="mdi:speaker"></ha-icon>`}
                        </span>
                        <div class="zone-popover-meta">
                          <span class="zone-popover-name">${o.name}</span>
                          <span class="zone-popover-track">${o.title}${o.subtitle&&o.subtitle!==o.name?` \xB7 ${o.subtitle}`:""}</span>
                        </div>
                        <button
                          class="media-ctrl-btn ${o.isPlaying?"primary":""}"
                          aria-label="${o.isPlaying?"Pause":"Play"} ${o.name}"
                          @click=${u=>this._togglePlayPause(u,o.entityId)}
                        >
                          <ha-icon icon="${o.isPlaying?"mdi:pause":"mdi:play"}"></ha-icon>
                        </button>
                      </div>
                    `})}
                </div>
              `:""}
          ${c?g?n`
                  <div
                    class="media-pill quick-launch"
                    role="button"
                    tabindex="0"
                    aria-label="Open Media Player"
                    @click=${()=>this._openSheet("media")}
                  >
                    <span class="media-thumb">
                      <ha-icon icon="${e.mediaPlayer.quick_launch_icon}"></ha-icon>
                    </span>
                    <div class="media-meta">
                      <span class="media-title">${e.mediaPlayer.quick_launch_label}</span>
                    </div>
                  </div>
                `:n`
                  <div
                    class="media-pill ${this._artworkPalette?"has-art-palette":""}"
                    style="${r}"
                    role="button"
                    tabindex="0"
                    aria-label="Open Media Player"
                    @touchstart=${o=>{this._touchStartX=o.touches[0]?.clientX??null,this._touchStartY=o.touches[0]?.clientY??null}}
                    @touchend=${o=>{if(this._touchStartX===null||this._touchStartY===null)return;let m=o.changedTouches[0]?.clientX??this._touchStartX,u=o.changedTouches[0]?.clientY??this._touchStartY,f=m-this._touchStartX,y=u-this._touchStartY;this._touchStartX=null,this._touchStartY=null,b&&Math.abs(f)>36&&Math.abs(f)>Math.abs(y)*1.2&&(this._mediaSwiped=!0,this._cycleSpeaker(f<0?1:-1),window.setTimeout(()=>{this._mediaSwiped=!1},320))}}
                    @click=${()=>{if(this._mediaSwiped){this._mediaSwiped=!1;return}this._openSheet("media")}}
                  >
                    <span class="media-thumb">
                      ${i.active?.artworkUrl?n`<img src="${i.active.artworkUrl}" alt="" />`:n`<ha-icon icon="mdi:speaker"></ha-icon>`}
                    </span>
                    <div class="media-meta">
                      <span class="media-title">${i.active?.title||"Media"}</span>
                      <span class="media-sub">
                        <span>${i.active?.name||""}</span>
                        ${b?n`
                              <button
                                class="zone-chip"
                                title="Choose active speaker"
                                aria-label="Choose active speaker"
                                @click=${o=>{o.stopPropagation(),this._moreOpen=!1,this._zonePickerOpen=!this._zonePickerOpen}}
                              >
                                ${i.activePlayers.length} ${e.mediaPlayer.active_when==="playing_or_paused"?"active":"playing"}
                                <ha-icon icon="mdi:chevron-up" style="--mdc-icon-size:12px;"></ha-icon>
                              </button>
                            `:""}
                      </span>
                      ${b?n`
                            <div class="media-dots" aria-hidden="true">
                              ${i.activePlayers.map(o=>n`<span class="media-dot ${o.entityId===i.active?.entityId?"active":""}"></span>`)}
                            </div>
                          `:""}
                    </div>
                    <button
                      class="media-ctrl-btn primary"
                      title="${i.active?.isPlaying?"Pause":"Play"}"
                      aria-label="${i.active?.isPlaying?"Pause":"Play"}"
                      @click=${o=>this._togglePlayPause(o)}
                    >
                      <ha-icon icon="${i.active?.isPlaying?"mdi:pause":"mdi:play"}"></ha-icon>
                    </button>
                    ${i.active&&i.active.duration>0?n`
                          <div class="media-progress-bar">
                            <div class="media-progress-fill" style="width:${v.toFixed(1)}%;"></div>
                          </div>
                        `:""}
                  </div>
                `:""}
          ${l.map(o=>{let m=$(this.hass,o.badge_rules,o.count_entity),u=m.show&&o.active_icon?o.active_icon:o.icon;return n`
              <button
                class="accessory-btn"
                title="${o.label||""}"
                aria-label="${o.label||"Action"}"
                @pointerdown=${()=>this._startHold(o.hold_action)}
                @pointerup=${()=>this._cancelHold()}
                @pointerleave=${()=>this._cancelHold()}
                @click=${()=>{if(this._holdFired){this._holdFired=!1;return}C(this,this.hass,o.tap_action,f=>this._openSheet("card",f))}}
              >
                <ha-ripple></ha-ripple>
                <ha-icon icon="${u}"></ha-icon>
                ${this._renderBadge(m)}
              </button>
            `})}
        </div>
      `}_renderSheet(e){if(!this._activeSheet)return"";let i=this._activeSheet==="media",c=i||!!this._activeSheetAction?.fill_height,l=i?this._getEffectivePlayersInfo():null,r=i&&e.mediaPlayer.use_art_colors&&l?.hasAnyActive?z(this._artworkPalette):"",g=i?l?.active?.name||"Media Player":this._activeSheetAction?.title||"Panel",v=i?l?.playingCount?`${l.playingCount} active zone${l.playingCount===1?"":"s"}`:"Music Assistant & Speakers":this._activeSheetAction?.subtitle||"",b=!c&&this._activeSheetAction?.max_height?`max-height:${this._activeSheetAction.max_height};`:"";return n`
        <div
          class="popup-backdrop"
          @click=${o=>{o.target===o.currentTarget&&this._closeSheet()}}
        >
          <div
            class="popup-sheet ${c?"fill-height":""}"
            style="${r}${r?";":""}${b}"
            role="dialog"
            aria-modal="true"
            aria-label="${g}"
            @ll-custom=${o=>this._handleSheetCustomEvent(o)}
            @close-dialog=${o=>this._handleSheetCustomEvent(o)}
            @passable-sheet-close=${o=>this._handleSheetCustomEvent(o)}
            @browser_mod.close_popup=${o=>this._handleSheetCustomEvent(o)}
          >
            <div class="sheet-drag-handle"></div>
            <div class="popup-header">
              <button class="close-button" aria-label="Close" @click=${()=>this._closeSheet()}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-title-stack">
                <h3>${g}</h3>
                ${v?n`<div class="popup-subtitle">${v}</div>`:""}
              </div>
              ${i&&l&&l.players.length>1?n`
                    <button
                      class="popup-header-action"
                      @click=${o=>this._cycleSpeaker(1,o)}
                    >
                      Switch
                    </button>
                  `:""}
            </div>
            <div class="popup-body ${c?"fill-height":""}">
              <div class="sheet-card-mount"></div>
            </div>
          </div>
        </div>
      `}render(){let e=this._getEffective();if(!e||!e.enabled)return n``;let i=e.isMobile&&e.mobileMaxRoutes>0&&e.routes.length>e.mobileMaxRoutes,c=i?e.routes.slice(0,e.mobileMaxRoutes):e.routes,l=i?e.routes.slice(e.mobileMaxRoutes):[],r=l.some(y=>K(y,this.activePath)),g=i?F(this.hass,l):{show:!1,severity:"primary"},v=[],b=[];for(let y of c)y.segment_break&&b.length>0&&(v.push(b),b=[]),b.push(y);b.length>0&&v.push(b);let o=e.standaloneButtons.filter(y=>y.placement==="leading"),m=e.standaloneButtons.filter(y=>y.placement!=="leading"),u=["pn-root",`pos-${e.position}`,`style-${e.style}`,e.glass?"glass":"",this._moreOpen||this._zonePickerOpen?"has-popover":""].filter(Boolean).join(" "),f=e.position==="bottom"||e.position==="top";return n`
        ${this._moreOpen||this._zonePickerOpen?n`<div
              class="popover-scrim"
              @click=${()=>{this._moreOpen=!1,this._zonePickerOpen=!1}}
            ></div>`:""}
        <div class="${u}">
          ${f?this._renderAccessoryRow(e):""}
          <nav class="dock-cluster" aria-label="Dashboard Navigation">
            ${this._renderStandaloneSlots(o)}
            ${v.map((y,x)=>n`
                ${e.style==="docked"&&x>0?n`<span class="segment-divider"></span>`:""}
                <div class="nav-segment">
                  ${y.map(h=>this._renderNavItem(h,e.showLabels))}
                  ${i&&x===v.length-1?n`
                        <button
                          class="nav-item ${r||this._moreOpen?"active":""} ${e.showLabels?"":"no-label"}"
                          aria-label="${e.moreLabel}"
                          aria-expanded="${this._moreOpen?"true":"false"}"
                          @click=${()=>{this._zonePickerOpen=!1,this._moreOpen=!this._moreOpen}}
                        >
                          <ha-ripple></ha-ripple>
                          <span class="nav-pill-indicator">
                            <ha-icon icon="${this._moreOpen?"mdi:close":e.moreIcon}"></ha-icon>
                            ${this._moreOpen?"":this._renderBadge(g)}
                          </span>
                          ${e.showLabels?n`<span class="nav-label">${e.moreLabel}</span>`:""}
                        </button>
                      `:""}
                </div>
              `)}
            ${i&&this._moreOpen?n`
                  <div class="more-popover" role="menu" aria-label="${e.moreLabel}">
                    ${l.map(y=>this._renderNavItem(y,e.showLabels))}
                  </div>
                `:""}
            ${this._renderStandaloneSlots(m)}
          </nav>
        </div>
        ${this._renderSheet(e)}
      `}},s.properties={hass:{attribute:!1},config:{attribute:!1},activePath:{type:String},_viewportWidth:{state:!0},_activeSheet:{state:!0},_activeSheetAction:{state:!0},_moreOpen:{state:!0},_zonePickerOpen:{state:!0},_manualSpeakerId:{state:!0},_artworkPalette:{state:!0},_progressTick:{state:!0}},s.styles=G(d),s}window.customCards=window.customCards||[];window.customCards.some(t=>t.type==="passable-navbar-card")||window.customCards.push({type:"passable-navbar-card",name:"Passable Navbar",description:"Material 3 Expressive hybrid global & card navbar with float/dock modes, segmented pills, standalone buttons, album-art mini-player quick-launch, and zero-scroll Passable card sheets.",preview:!1});H(t=>{customElements.get("passable-navbar-shell")||customElements.define("passable-navbar-shell",X(t)),customElements.get("passable-navbar-card-editor")||customElements.define("passable-navbar-card-editor",I(t)),customElements.get("passable-navbar-card")||customElements.define("passable-navbar-card",B(t)),O()});})();
