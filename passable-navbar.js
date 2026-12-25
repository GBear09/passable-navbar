/** Passable Navbar v1.1.5 | Material 3 Expressive Hybrid Global & Card Navbar */
"use strict";(()=>{function O(t){var p;let{LitElement:a,html:n,css:c}=t;return p=class extends a{constructor(){super(),this.hass=void 0,this.config=void 0}static getConfigElement(){return document.createElement("passable-navbar-card-editor")}static getStubConfig(){return{type:"custom:passable-navbar-card",style:"floating",position:"bottom",glass:!0,mobile_max_routes:5,routes:[{label:"Home",icon:"mdi:home",url:"/lovelace/0"},{label:"Areas",icon:"mdi:view-dashboard",url:"/lovelace/areas"},{label:"Settings",icon:"mdi:cog",url:"/config/dashboard"}]}}setConfig(e){if(!e||!Array.isArray(e.routes))throw new Error("passable-navbar-card requires a 'routes' array.");this.config={...e}}getGridOptions(){return{columns:12,rows:"auto",min_columns:4}}getCardSize(){return 1}_isGlobalActive(){try{return!!document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.__passableNavbarGlobalActive}catch{return!1}}_isEditMode(){try{return!!document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.lovelace?.editMode}catch{return!1}}render(){if(!this.config)return n``;let e=this._isGlobalActive(),i=this._isEditMode();return e?i?n`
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
      `}},p.properties={hass:{attribute:!1},config:{attribute:!1}},p.styles=c`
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
    `,p}function q(t){var p;let{LitElement:a,html:n,css:c}=t;return p=class extends a{constructor(){super(),this.hass=void 0,this._config=void 0}setConfig(e){this._config={...e}}_valueChanged(e){if(!this._config)return;let i={...this._config,...e.detail.value};this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:i}}))}render(){if(!this.hass||!this._config)return n``;let e=[{name:"style",label:"Navbar Style",selector:{select:{mode:"dropdown",options:[{value:"floating",label:"Floating Pill"},{value:"docked",label:"Docked Edge-to-Edge"}]}}},{name:"position",label:"Position",selector:{select:{mode:"dropdown",options:[{value:"bottom",label:"Bottom"},{value:"left",label:"Left Rail"},{value:"right",label:"Right Rail"},{value:"top",label:"Top"}]}}},{name:"glass",label:"Glass Backdrop Blur",selector:{boolean:{}}},{name:"show_labels",label:"Show Route Labels",selector:{boolean:{}}},{name:"mobile_max_routes",label:"Max Mobile Routes before 'More' (0 = show all)",selector:{number:{min:0,max:8,mode:"box"}}}];return n`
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
      `}},p.properties={hass:{attribute:!1},_config:{state:!0}},p.styles=c`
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
    `,p}function Z(){try{return document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")||null}catch{return null}}function J(){try{return document.querySelector("home-assistant")?.hass}catch{return}}function ee(){let t=window.location.pathname.split("/").filter(Boolean);return t.length>=2?t[t.length-1].toLowerCase():""}function te(t){try{let a=t.shadowRoot?.querySelector("#view");if(!a)return null;let n=a.querySelector("hui-view-container")||a.querySelector("hui-view")||a.firstElementChild;if(!n)return null;let c=n.shadowRoot?.querySelector("hui-view")||n.querySelector("hui-view")||n;return c.shadowRoot?.querySelector("hui-sections-view, hui-masonry-view, hui-sidebar-view, hui-panel-view")||c.querySelector("hui-sections-view, hui-masonry-view, hui-sidebar-view, hui-panel-view")||c}catch{return null}}function N(t){if(t)try{t.shadowRoot?.querySelector("#passable-navbar-view-spacer")?.remove(),t.dataset.pnPadded&&(t.style.paddingBottom="",delete t.dataset.pnPadded)}catch{}}function H(t,a,n){let c=t.shadowRoot;if(!c)return null;let p=c.querySelector("#passable-navbar-padding");if(!a)return p?.remove(),N(n),t.style.removeProperty("--passable-navbar-bottom-offset"),null;p||(p=document.createElement("style"),p.id="passable-navbar-padding",c.appendChild(p));let u=[];if(a.position==="top"&&a.topPx>0?u.push(`padding-top: ${a.topPx}px !important;`):a.position==="left"&&a.railPx>0?u.push(`padding-left: ${a.railPx}px !important;`):a.position==="right"&&a.railPx>0&&u.push(`padding-right: ${a.railPx}px !important;`),a.position==="bottom"&&a.bottomPx>0){let e=`${a.bottomPx}px`;t.style.setProperty("--passable-navbar-bottom-offset",e),p.textContent="#view, hui-view-container { box-sizing: border-box !important; }";let i=te(t);if(n&&n!==i&&N(n),i)if(i.shadowRoot){let l=i.shadowRoot.querySelector("#passable-navbar-view-spacer");l||(l=document.createElement("style"),l.id="passable-navbar-view-spacer",i.shadowRoot.appendChild(l)),l.textContent=`:host { padding-bottom: ${e} !important; box-sizing: border-box !important; }`}else i.style.paddingBottom=e,i.dataset.pnPadded="1";return i}return N(n),t.style.removeProperty("--passable-navbar-bottom-offset"),p.textContent=u.length?`#view, hui-view-container { ${u.join(" ")} box-sizing: border-box !important; }`:"",null}function Y(){if(typeof window>"u"||window.__passableNavbarGlobalStarted)return;window.__passableNavbarGlobalStarted=!0;let t=null,a=null,n,c,p="",u,e=null,i=null,l=()=>{t&&(t.__passableNavbarGlobalActive=!1,H(t,null,i)),a&&a.parentNode&&a.parentNode.removeChild(a),a=null,t=null,n=void 0,u=void 0,e=null,i=null},s=()=>{let r=Z();if(!r||!r.shadowRoot){a&&l();return}let _=r.lovelace?.config?.passable_navbar;if(!_||_.enabled===!1){(t===r||a)&&l();return}let g=r.hass||J(),f=!!r.lovelace?.editMode,o=_.hide_in_edit_mode!==!1,d=ee(),m=Array.isArray(_.exclude_views)&&_.exclude_views.some(b=>String(b).toLowerCase()===d);if(r.__passableNavbarGlobalActive=!0,o&&f||m){a&&(a.style.display="none"),i=H(r,null,i),u=f;return}if(t!==r||!a||!r.shadowRoot.contains(a)){a&&a.parentNode&&a.parentNode.removeChild(a),t=r;let b=document.createElement("passable-navbar-shell");b.addEventListener("passable-navbar-metrics",h=>{let v=h.detail;e=v,t&&(i=H(t,v,i))}),r.shadowRoot.appendChild(b),a=b,n=void 0,c=void 0,p="",i=null}a.style.display="";let y=window.location.pathname;_!==n&&(a.config=_,n=_),y!==p&&(a.activePath=y,p=y),g&&(g!==c||f!==u)&&(a.hass=g,c=g,u=f),e&&t&&(i=H(t,e,i))};window.addEventListener("location-changed",()=>{setTimeout(s,60),setTimeout(s,260)}),window.addEventListener("popstate",()=>{setTimeout(s,60),setTimeout(s,260)}),window.addEventListener("ll-rebuild",()=>setTimeout(s,80)),window.setInterval(s,450),s()}function W(){let t=customElements.get("ha-panel-lovelace")||customElements.get("hui-entities-card")||customElements.get("hui-masonry-view")||customElements.get("hc-main");if(!t)return null;let a=Object.getPrototypeOf(t);return!a||!a.prototype?.html||!a.prototype?.css?null:{LitElement:a,html:a.prototype.html,css:a.prototype.css}}function T(t){let a=W();if(a){t(a);return}Promise.race([customElements.whenDefined("ha-panel-lovelace"),customElements.whenDefined("hui-entities-card"),customElements.whenDefined("hui-masonry-view"),customElements.whenDefined("hc-main")]).then(()=>{let n=W();n?t(n):setTimeout(()=>T(t),50)})}function z(t){if(!t)return;let a=t.startsWith("/")?t:`/${t}`;window.location.pathname!==a&&(window.history.pushState(null,"",a),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}function M(t,a,n,c){if(!(!n||n.action==="none"))switch(n.action){case"navigate":{let p=n.navigation_path||n.url;p&&z(p);break}case"url":{let p=n.url_path||n.url;if(!p)break;n.new_tab?window.open(p,"_blank","noopener,noreferrer"):window.location.href=p;break}case"call-service":case"perform-action":{if(!a)break;let p=n.service||n.perform_action;if(!p||!p.includes("."))break;let[u,e]=p.split(".",2),i=n.service_data||n.data||{};a.callService(u,e,i,n.target);break}case"toggle":{let p=n.entity||n.entity_id;if(!a||!p)break;a.callService("homeassistant","toggle",{entity_id:p});break}case"more-info":{let p=n.entity||n.entity_id;if(!p)break;t.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:p}}));break}case"sheet_card":{c(n);break}case"fire-dom-event":{t.dispatchEvent(new CustomEvent("ll-custom",{bubbles:!0,composed:!0,detail:n}));break}default:break}}function ae(t,a,n){t/=255,a/=255,n/=255;let c=Math.max(t,a,n),p=Math.min(t,a,n),u=0,e=0,i=(c+p)/2;if(c!==p){let l=c-p;switch(e=i>.5?l/(2-c-p):l/(c+p),c){case t:u=(a-n)/l+(a<n?6:0);break;case a:u=(n-t)/l+2;break;default:u=(t-a)/l+4;break}u/=6}return[Math.round(u*360),Math.round(e*100),Math.round(i*100)]}var $=new Map,ne=40;function D(t,a){if($.size>=ne){let n=$.keys().next().value;n!==void 0&&$.delete(n)}$.set(t,a)}function ie(t){if(t.startsWith("/")||t.startsWith("data:")||t.startsWith("blob:"))return!0;if(typeof window<"u"&&window.location?.origin)try{return new URL(t,window.location.origin).origin===window.location.origin}catch{return!1}return!1}function oe(t,a,n){let c=document.createElement("canvas");c.width=24,c.height=24;let p=c.getContext("2d");if(!p)return null;p.drawImage(t,0,0,24,24);let u=p.getImageData(0,0,24,24).data,e=new Map,i=new Map;for(let o=0;o<u.length;o+=4){if(u[o+3]<180)continue;let[m,y,b]=ae(u[o],u[o+1],u[o+2]);if(b<12||b>92)continue;let h=Math.floor(m/15)*15,v=y/100,x=v*v+.15,k=i.get(h)||{score:0,hSum:0,sSum:0,count:0};if(k.score+=x,k.hSum+=m,k.sSum+=y,k.count+=1,i.set(h,k),y>=18&&b>=15&&b<=85){let w=e.get(h)||{score:0,hSum:0,sSum:0,count:0};w.score+=x,w.hSum+=m,w.sSum+=y,w.count+=1,e.set(h,w)}}let l=e.size>0?e:i;if(l.size===0)return null;let s=null;if(l.forEach(o=>{(!s||o.score>s.score)&&(s=o)}),!s)return null;let r=Math.round(s.hSum/s.count),_=Math.round(s.sSum/s.count);if(n){let o=Math.max(22,Math.min(46,_)),d=Math.max(52,Math.min(82,_));return{url:a,dark:!0,bg:`hsl(${r}, ${o}%, 13%)`,surface:`hsl(${r}, ${Math.max(16,o-4)}%, 17%)`,surfaceHigh:`hsl(${r}, ${Math.max(16,o-2)}%, 22%)`,surfaceHighest:`hsl(${r}, ${o}%, 28%)`,accent:`hsl(${r}, ${d}%, 74%)`,onBg:`hsl(${r}, 20%, 92%)`,onMuted:`hsl(${r}, 14%, 72%)`,trackBg:`hsl(${r}, ${Math.max(18,Math.min(38,_))}%, 26%)`,outline:`hsla(${r}, ${o}%, 72%, 0.22)`,primaryContainer:`hsla(${r}, ${d}%, 58%, 0.28)`,onPrimaryContainer:`hsl(${r}, ${Math.min(88,d+10)}%, 90%)`}}let g=Math.max(24,Math.min(48,_)),f=Math.max(55,Math.min(80,_));return{url:a,dark:!1,bg:`hsl(${r}, ${g}%, 92%)`,surface:`hsl(${r}, ${Math.max(18,g-4)}%, 88%)`,surfaceHigh:`hsl(${r}, ${g}%, 84%)`,surfaceHighest:`hsl(${r}, ${g}%, 79%)`,accent:`hsl(${r}, ${f}%, 38%)`,onBg:`hsl(${r}, 25%, 14%)`,onMuted:`hsl(${r}, 18%, 34%)`,trackBg:`hsl(${r}, ${g}%, 80%)`,outline:`hsla(${r}, ${g}%, 28%, 0.2)`,primaryContainer:`hsla(${r}, ${f}%, 44%, 0.22)`,onPrimaryContainer:`hsl(${r}, ${f}%, 20%)`}}function F(t,a,n){if(!t){n(null);return}let c=`${a?"d":"l"}:${t}`;if($.has(c)){n($.get(c)??null);return}let p=new Image;ie(t)||(p.crossOrigin="anonymous"),p.onload=()=>{try{let u=oe(p,t,a);D(c,u),n(u)}catch{D(c,null),n(null)}},p.onerror=()=>{n(null)},p.src=t}function L(t){return t?[`--mp-bg: ${t.bg}`,`--mp-surface: ${t.surface}`,`--mp-surface-high: ${t.surfaceHigh}`,`--mp-surface-highest: ${t.surfaceHighest}`,`--mp-accent: ${t.accent}`,`--mp-on-bg: ${t.onBg}`,`--mp-on-muted: ${t.onMuted}`,`--mp-track-bg: ${t.trackBg}`,`--mp-outline: ${t.outline}`,`--mp-primary-container: ${t.primaryContainer}`,`--mp-on-primary-container: ${t.onPrimaryContainer}`].join("; "):""}var j={danger:4,warning:3,info:2,primary:2,success:1};function re(t,a,n){let c=t?.states?.[a];if(c)return n?c.attributes?.[n]:c.state}function R(t,a){if(!t||Array.isArray(a.all)&&a.all.length>0&&!a.all.every(u=>R(t,u))||Array.isArray(a.any)&&a.any.length>0&&!a.any.some(u=>R(t,u)))return!1;if(!a.entity)return!!(Array.isArray(a.all)&&a.all.length>0||Array.isArray(a.any)&&a.any.length>0);let n=re(t,a.entity,a.attribute);if(n===void 0)return!1;let c=String(n),p=c.toLowerCase();if(a.state!==void 0&&p!==String(a.state).toLowerCase()||Array.isArray(a.state_in)&&a.state_in.length>0&&!a.state_in.some(e=>String(e).toLowerCase()===p)||Array.isArray(a.state_not_in)&&a.state_not_in.length>0&&a.state_not_in.some(e=>String(e).toLowerCase()===p))return!1;if(a.above!==void 0||a.below!==void 0){let u=Number(n);if(!Number.isFinite(u)||a.above!==void 0&&!(u>a.above)||a.below!==void 0&&!(u<a.below))return!1}if(a.regex)try{if(!new RegExp(a.regex,"i").test(c))return!1}catch{return!1}return!0}function P(t,a){if(!t||!a)return 0;let n=t.states?.[a];if(!n)return 0;let c=Number(n.state);return Number.isFinite(c)?Math.max(0,Math.round(c)):0}function E(t,a,n){let c=null,p=-1;if(Array.isArray(a)&&t)for(let u of a){if((u.entity||Array.isArray(u.all)&&u.all.length>0||Array.isArray(u.any)&&u.any.length>0)&&!R(t,u))continue;let i=u.severity||"primary",l=j[i]??1,s=u.text;if(!s&&u.count_entity){let r=P(t,u.count_entity);r>0&&(s=r>99?"99+":String(r))}(!c||l>p)&&(p=l,c={show:!0,severity:i,color:u.color,text:s,icon:u.icon,pulse:u.pulse})}if(c){if(!c.text&&n){let u=P(t,n);u>0&&(c.text=u>99?"99+":String(u))}return c}if(n){let u=P(t,n);if(u>0)return{show:!0,severity:"primary",text:u>99?"99+":String(u)}}return{show:!1,severity:"primary"}}function U(t,a){let n=null,c=-1;for(let p of a){let u=E(t,p.badge_rules);if(!u.show)continue;let e=j[u.severity]??1;(!n||e>c)&&(c=e,n={show:!0,severity:u.severity,color:u.color,pulse:u.pulse})}return n||{show:!1,severity:"primary"}}function B(t,a){let n=t||"all";return n==="never"?!1:n==="all"?!0:n==="mobile"?a:!a}function se(t,a){if(!Array.isArray(t.users)||t.users.length===0)return!0;let n=String(a?.user?.id||"").trim().toLowerCase(),c=String(a?.user?.name||"").trim().toLowerCase();return!n&&!c?!1:t.users.some(p=>{let u=String(p).trim().toLowerCase();return u&&(u===n||u===c)})}function le(t,a){return!(typeof t.min_width=="number"&&a<t.min_width||typeof t.max_width=="number"&&a>t.max_width)}function G(t){if(!Array.isArray(t))return[];let a=[];for(let n of t)if(typeof n=="string"){let c=n.trim();c&&a.push({entity_id:c,can_be_grouped:!0})}else n&&typeof n=="object"&&n.entity_id&&a.push({...n,entity_id:n.entity_id.trim(),can_be_grouped:n.can_be_grouped!==!1});return a}function K(t,a,n){let c=typeof t.mobile_breakpoint=="number"?t.mobile_breakpoint:768,p=n<c,u=t.style||"floating",e=t.position||"bottom",i=t.glass!==!1,l=t.show_labels!==!1,s=typeof t.mobile_max_routes=="number"?t.mobile_max_routes:5,r=t.more_label||"More",_=t.more_icon||"mdi:dots-horizontal",g=Array.isArray(t.exclude_views)?[...t.exclude_views]:[],f={enabled:t.auto_padding?.enabled!==!1,bottom_px:t.auto_padding?.bottom_px,top_px:t.auto_padding?.top_px,rail_px:t.auto_padding?.rail_px,offset_px:typeof t.auto_padding?.offset_px=="number"?t.auto_padding.offset_px:28},o=Array.isArray(t.routes)?t.routes.map(v=>({...v})):[],d=Array.isArray(t.standalone_buttons)?t.standalone_buttons.map(v=>({...v})):[],m=Array.isArray(t.accessory_actions)?t.accessory_actions.map(v=>({...v})):[],y=t.media_player||{},b=G(y.players),h={enabled:y.enabled!==void 0?y.enabled:b.length>0,show_on:y.show_on||"mobile",idle_mode:y.idle_mode||"quick_launch",quick_launch_label:y.quick_launch_label||"Music",quick_launch_icon:y.quick_launch_icon||"mdi:music-note",default_entity:y.default_entity,use_art_colors:y.use_art_colors!==!1,active_when:y.active_when||"playing",players:b,card_options:{...y.card_options||{}}};if(Array.isArray(t.profiles)){for(let v of t.profiles)if(v&&!(!se(v,a)||!le(v,n))){if(v.style&&(u=v.style),v.position&&(e=v.position),v.glass!==void 0&&(i=v.glass),v.show_labels!==void 0&&(l=v.show_labels),v.mobile_max_routes!==void 0&&(s=v.mobile_max_routes),v.more_label&&(r=v.more_label),v.more_icon&&(_=v.more_icon),Array.isArray(v.exclude_views)&&(g=[...v.exclude_views]),v.auto_padding&&(f={...f,...v.auto_padding}),v.standalone_buttons&&(d=v.standalone_buttons.map(x=>({...x}))),v.accessory_actions&&(m=v.accessory_actions.map(x=>({...x}))),v.media_player){let x=v.media_player;x.enabled!==void 0&&(h.enabled=x.enabled),x.show_on&&(h.show_on=x.show_on),x.idle_mode&&(h.idle_mode=x.idle_mode),x.quick_launch_label&&(h.quick_launch_label=x.quick_launch_label),x.quick_launch_icon&&(h.quick_launch_icon=x.quick_launch_icon),x.default_entity&&(h.default_entity=x.default_entity),x.use_art_colors!==void 0&&(h.use_art_colors=x.use_art_colors),x.active_when&&(h.active_when=x.active_when),x.players&&(h.players=G(x.players)),x.card_options&&(h.card_options={...h.card_options,...x.card_options})}v.route_overrides&&(o=o.map(x=>{let k=x.id?v.route_overrides?.[x.id]:void 0,w=v.route_overrides?.[x.label.toLowerCase()],S=k||w;return S?{...x,...S}:x}))}}return o=o.filter(v=>!v.hidden),d=d.filter(v=>!v.hidden&&B(v.show_on,p)),m=m.filter(v=>!v.hidden&&B(v.show_on,p)),h.enabled=h.enabled&&h.players.length>0&&B(h.show_on,p),{enabled:t.enabled!==!1,isMobile:p,style:u,position:e,glass:i,showLabels:l,mobileMaxRoutes:s,moreLabel:r,moreIcon:_,hideInEditMode:t.hide_in_edit_mode!==!1,excludeViews:g,autoPadding:f,routes:o,standaloneButtons:d,mediaPlayer:h,accessoryActions:m}}function X(t){return t`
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
      min-width: 0;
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
      gap: 8px;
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
      max-height: calc(100dvh - 180px);
      overflow-y: auto;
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

    .media-ctrls {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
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

    .media-ctrl-btn:active {
      transform: scale(0.9);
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
      height: 100dvh;
      max-height: 100dvh;
      max-width: 100%;
      border-radius: 0;
      border: none;
      padding-top: env(safe-area-inset-top, 0px);
    }

    @media (min-width: 768px) {
      .popup-sheet {
        max-width: 680px;
        border-radius: var(--pn-radius-sheet);
        border-bottom: 1px solid var(--mp-outline, var(--pn-outline-variant));
      }
      .popup-sheet.fill-height {
        max-width: min(92vw, 960px);
        height: min(90dvh, 860px);
        max-height: calc(100dvh - 40px);
        border-radius: var(--pn-radius-sheet);
        border: 1px solid var(--mp-outline, var(--pn-outline-variant));
        padding-top: 0;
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

    /* Narrow Screen Safety */
    @media (max-width: 360px) {
      .nav-item {
        min-width: 48px;
        padding: 4px 4px;
      }

      .standalone-btn {
        padding: 0 11px;
      }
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
  `}function I(t){return(t||"").split("?")[0].split("#")[0].replace(/\/+$/,"")||"/"}function V(t,a){let n=I(a);if(t.url&&I(t.url)===n)return!0;if(Array.isArray(t.match_paths)){for(let c of t.match_paths)if(I(c)===n)return!0}if(Array.isArray(t.match_prefixes))for(let c of t.match_prefixes){let p=I(c);if(p!=="/"&&(n===p||n.startsWith(p+"/")))return!0}return!1}function de(t,a){let n=t?.states?.[a.entity_id],c=n?.attributes||{},p=a.ma_entity_id||(t?.states?.[`${a.entity_id}_ma`]?`${a.entity_id}_ma`:null),u=p?t?.states?.[p]:void 0,e=u?.attributes||{},i=n?.state||"unavailable",l=Array.isArray(c.group_members)?c.group_members:[],s=l.length>1&&l[0]!==a.entity_id,r=String(c.media_title||e.media_title||"").trim(),_=String(c.media_artist||e.media_artist||"").trim(),g=String(a.name||c.friendly_name||a.entity_id.replace(/^media_player\./,"")),f=String(c.entity_picture_local||c.entity_picture||e.entity_picture_local||e.entity_picture||""),o=f&&t?.hassUrl&&f.startsWith("/")?t.hassUrl(f):f,d=typeof c.media_duration=="number"&&c.media_duration>0?c.media_duration:typeof e.media_duration=="number"&&e.media_duration>0?e.media_duration:0,m=typeof c.media_position=="number"?c.media_position:typeof e.media_position=="number"?e.media_position:0,y=typeof c.media_position_updated_at=="string"?c.media_position_updated_at:typeof e.media_position_updated_at=="string"?e.media_position_updated_at:null,b=typeof c.supported_features=="number"?c.supported_features:null,h=typeof e.supported_features=="number"?e.supported_features:null,x=(b!==null&&(b&32)!==0||h!==null&&(h&32)!==0||b===null&&h===null)&&(i==="playing"||i==="paused"||u?.state==="playing"||u?.state==="paused");return{config:a,entityId:a.entity_id,maEntityId:p,name:g,state:i,isPlaying:i==="playing",isPaused:i==="paused",isGroupChild:s,title:r||(i==="playing"?"Playing":i==="paused"?"Paused":g),subtitle:_||g,artworkUrl:o,duration:d,position:m,positionUpdatedAt:y,canNext:x}}function ce(t){if(!t||t.duration<=0)return 0;let a=t.position;if(t.isPlaying&&t.positionUpdatedAt){let n=new Date(t.positionUpdatedAt).getTime();Number.isFinite(n)&&(a=a+Math.max(0,(Date.now()-n)/1e3))}return Math.max(0,Math.min(100,a/t.duration*100))}function Q(t){var p;let{LitElement:a,html:n,css:c}=t;return p=class extends a{constructor(){super(),this.hass=void 0,this.config=void 0,this.activePath=typeof window<"u"?window.location.pathname:"/",this._viewportWidth=typeof window<"u"?window.innerWidth:1024,this._activeSheet=null,this._activeSheetAction=null,this._moreOpen=!1,this._zonePickerOpen=!1,this._manualSpeakerId=null,this._sheetMediaEntityId=null,this._stickyPausedSpeakerId=null,this._artworkPalette=null,this._progressTick=0,this._mountedCard=null,this._mountedCardKey="",this._lastArtKey="",this._progressTimer=null,this._resizeHandler=null,this._locationHandler=null,this._keyHandler=null,this._dockObserver=null,this._observedRootEl=null,this._touchStartX=null,this._touchStartY=null,this._mediaSwiped=!1,this._dragStartY=null,this._dragStartX=null,this._dragStartTime=0,this._dragCurrentY=0,this._dragFromHandle=!1,this._isDraggingSheet=!1,this._dragTouchMoveBound=null,this._holdTimer=null,this._holdFired=!1,this._lastMetricsKey=""}connectedCallback(){super.connectedCallback(),this._viewportWidth=window.innerWidth,this.activePath=window.location.pathname,this._resizeHandler=()=>{Math.abs(window.innerWidth-this._viewportWidth)>=2&&(this._viewportWidth=window.innerWidth,this.requestUpdate())},this._locationHandler=()=>{this.activePath=window.location.pathname,this.requestUpdate()},this._keyHandler=e=>{if(e.key==="Escape")if(this._activeSheet){if(this._hasOpenNestedPopup())return;this._closeSheet()}else(this._moreOpen||this._zonePickerOpen)&&(this._moreOpen=!1,this._zonePickerOpen=!1)},window.addEventListener("resize",this._resizeHandler,{passive:!0}),window.addEventListener("location-changed",this._locationHandler),window.addEventListener("popstate",this._locationHandler),window.addEventListener("keydown",this._keyHandler),this._progressTimer=window.setInterval(()=>{this._getEffectivePlayersInfo().active?.isPlaying&&(this._progressTick+=1)},2e3)}disconnectedCallback(){super.disconnectedCallback(),this._resizeHandler&&window.removeEventListener("resize",this._resizeHandler),this._locationHandler&&(window.removeEventListener("location-changed",this._locationHandler),window.removeEventListener("popstate",this._locationHandler)),this._keyHandler&&window.removeEventListener("keydown",this._keyHandler),this._progressTimer!==null&&(clearInterval(this._progressTimer),this._progressTimer=null),this._holdTimer!==null&&(clearTimeout(this._holdTimer),this._holdTimer=null),this._dockObserver&&(this._dockObserver.disconnect(),this._dockObserver=null,this._observedRootEl=null)}_getEffective(){return this.config?K(this.config,this.hass,this._viewportWidth):null}_getEffectivePlayersInfo(){let e=this._getEffective();if(!e||!e.mediaPlayer.enabled||e.mediaPlayer.players.length===0)return{players:[],activePlayers:[],active:null,playingCount:0,hasAnyActive:!1};let i=e.mediaPlayer.players.map(h=>de(this.hass,h)),l=e.mediaPlayer.active_when,s=h=>l==="playing_or_paused"?h.isPlaying||h.isPaused:h.isPlaying,_=i.filter(h=>h.isPlaying&&!h.isGroupChild).length||i.filter(h=>h.isPlaying).length,g=i.some(s),f=i.filter(h=>s(h)&&!h.isGroupChild),o=f.length>0?[...f]:i.filter(s),d=this._stickyPausedSpeakerId&&i.find(h=>h.entityId===this._stickyPausedSpeakerId)||null,m=!!(d&&(d.isPaused||d.isPlaying));m&&d&&!o.some(h=>h.entityId===d.entityId)&&o.unshift(d);let y=h=>{let v=h.find(k=>k.isPlaying&&!k.isGroupChild);if(v)return v;let x=h.find(k=>k.isPlaying);if(x)return x;if(l==="playing_or_paused"){let k=h.find(S=>S.isPaused&&!S.isGroupChild);if(k)return k;let w=h.find(S=>S.isPaused);if(w)return w}return null},b=null;if(m&&d)b=d;else if(this._manualSpeakerId){let h=i.find(v=>v.entityId===this._manualSpeakerId);h&&(s(h)||!g)&&(b=h)}return b||(b=y(i)),!b&&e.mediaPlayer.default_entity&&(b=i.find(h=>h.entityId===e.mediaPlayer.default_entity)||null),b||(b=i[0]||null),{players:i,activePlayers:o,active:b,playingCount:_,hasAnyActive:g||m}}_syncArtworkPalette(){let e=this._getEffective(),i=this._getEffectivePlayersInfo(),l=e?.mediaPlayer.use_art_colors!==!1,s=this.hass?.themes?.darkMode!==!1,r=l&&i.hasAnyActive&&i.active?.artworkUrl?i.active.artworkUrl:"",_=`${s?"d":"l"}:${r}`;if(_!==this._lastArtKey){if(this._lastArtKey=_,!r){this._artworkPalette=null;return}F(r,s,g=>{this._lastArtKey===_&&(this._artworkPalette=g)})}}_emitMetrics(){let e=this._getEffective();if(!e)return;let i=this.shadowRoot?.querySelector(".pn-root"),l=0,s=0,r=0,_=e.autoPadding.offset_px??28;if(e.autoPadding.enabled&&i){let f=i.getBoundingClientRect();e.position==="bottom"?l=e.autoPadding.bottom_px??Math.ceil(f.height+_):e.position==="top"?s=e.autoPadding.top_px??Math.ceil(f.height+_):r=e.autoPadding.rail_px??Math.ceil(f.width+16)}let g=`${e.position}|${e.style}|${l}|${s}|${r}`;g!==this._lastMetricsKey&&(this._lastMetricsKey=g,this.dispatchEvent(new CustomEvent("passable-navbar-metrics",{bubbles:!0,composed:!0,detail:{position:e.position,style:e.style,bottomPx:l,topPx:s,railPx:r}})))}_observeDockSize(){if(typeof ResizeObserver>"u")return;let e=this.shadowRoot?.querySelector(".pn-root");!e||e===this._observedRootEl||(this._dockObserver?this._observedRootEl&&this._dockObserver.unobserve(this._observedRootEl):this._dockObserver=new ResizeObserver(()=>this._emitMetrics()),this._dockObserver.observe(e),this._observedRootEl=e)}_bindSheetDragListeners(){let e=this.shadowRoot?.querySelector(".popup-sheet");if(!e||e.__pnDragBound)return;e.__pnDragBound=!0;let i=o=>{let d=o.composedPath?o.composedPath():[];for(let m of d){if(m===e)break;if(!(m instanceof HTMLElement))continue;let y=m.tagName;if(y==="BUTTON"||y==="INPUT"||y==="SELECT"||y==="TEXTAREA"||y==="A"||m.classList?.contains("dimmer-range")||m.classList?.contains("slider-track")||m.getAttribute("role")==="slider")return!0}return!1},l=e.querySelector(":scope > .sheet-drag-handle"),s=e.querySelector(":scope > .popup-header"),r=o=>{let d=o.composedPath?o.composedPath():[];for(let m of d){if(m===e)break;if(m===l||m===s)return!0}return!1},_=o=>{let d=o.composedPath?o.composedPath():[];for(let m of d){if(m===e)break;if(m instanceof HTMLElement&&(m.classList?.contains("popup-overlay")||m.classList?.contains("popup-content")||m.getAttribute("role")==="dialog"||m.getAttribute("aria-modal")==="true"))return!0}return!1},g=o=>{let d=o.composedPath?o.composedPath():[];for(let y of d){if(y===e)break;if(y instanceof HTMLElement){let b=y.scrollTop;if(typeof b=="number"&&b>1)return!1}}let m=e.querySelector(".popup-body");return!(m&&m.scrollTop>1)},f=()=>{if(this._dragStartY===null)return;let o=this._dragCurrentY,d=Math.max(1,Date.now()-this._dragStartTime),m=o/d,y=this._isDraggingSheet;this._dragStartY=null,this._dragStartX=null,this._dragCurrentY=0,this._dragFromHandle=!1,this._isDraggingSheet=!1;let b=this.shadowRoot?.querySelector(".popup-backdrop");y&&(o>80||m>.45?(e.style.transition="transform 180ms cubic-bezier(0.32, 0, 0.67, 0)",e.style.transform="translateY(100%)",b&&(b.style.transition="opacity 180ms ease-out",b.style.opacity="0"),window.setTimeout(()=>this._closeSheet(),175)):(e.style.transition="transform 240ms cubic-bezier(0.32, 1.15, 0.3, 1)",e.style.transform="",b&&(b.style.transition="opacity 200ms ease-out",b.style.opacity=""),window.setTimeout(()=>{e&&(e.style.transition=""),b&&(b.style.transition="")},250)))};e.addEventListener("touchstart",o=>{if(o.touches.length!==1||_(o)||i(o))return;let d=r(o);!d&&!g(o)||(this._dragStartY=o.touches[0].clientY,this._dragStartX=o.touches[0].clientX,this._dragStartTime=Date.now(),this._dragCurrentY=0,this._dragFromHandle=d,this._isDraggingSheet=!1)},{passive:!0}),e.addEventListener("touchmove",o=>{if(this._dragStartY===null||this._dragStartX===null||o.touches.length!==1)return;let d=o.touches[0].clientY-this._dragStartY,m=o.touches[0].clientX-this._dragStartX;if(!this._isDraggingSheet){if(d<0){this._dragStartY=null;return}let h=this._dragFromHandle?6:12,v=this._dragFromHandle?1:1.3;if(d>h&&d>Math.abs(m)*v){if(!this._dragFromHandle&&!g(o)){this._dragStartY=null;return}this._isDraggingSheet=!0}else if(Math.abs(m)>16){this._dragStartY=null;return}else return}o.cancelable&&o.preventDefault();let y=Math.max(0,d);this._dragCurrentY=y,e.style.transition="none",e.style.transform=`translateY(${y}px)`;let b=this.shadowRoot?.querySelector(".popup-backdrop");b&&(b.style.transition="none",b.style.opacity=String(Math.max(.15,1-y/420)))},{passive:!1}),e.addEventListener("touchend",f,{passive:!0}),e.addEventListener("touchcancel",f,{passive:!0})}updated(){this._syncArtworkPalette(),this._syncSheetCard(),this._observeDockSize(),this._bindSheetDragListeners(),this._emitMetrics()}_openSheet(e,i){this._moreOpen=!1,this._zonePickerOpen=!1,this._activeSheet=e,this._activeSheetAction=i||null,this._sheetMediaEntityId=e==="media"&&this._getEffectivePlayersInfo().active?.entityId||null,this._mountedCardKey=""}_hasOpenNestedPopup(){let e=this._mountedCard?.shadowRoot;return e?!!e.querySelector('.popup-overlay, [role="dialog"][aria-modal="true"]'):!1}_closeSheet(){this._activeSheet=null,this._activeSheetAction=null,this._sheetMediaEntityId=null,this._stickyPausedSpeakerId=null,this._mountedCard=null,this._mountedCardKey="",this._isDraggingSheet=!1,this._dragStartY=null}_buildMediaCardConfig(e){let i=this._getEffectivePlayersInfo();return{type:"custom:passable-media-player-card",layout:"hub",mode:"in-card",height:"100%",entity_id:this._sheetMediaEntityId||i.active?.entityId||e.mediaPlayer.default_entity||e.mediaPlayer.players[0]?.entity_id,use_art_colors:e.mediaPlayer.use_art_colors,media_players:e.mediaPlayer.players,options:{player_is_active_when:e.mediaPlayer.active_when,show_volume_step_buttons:!0,transparent_background_on_home:!1,...e.mediaPlayer.card_options||{}}}}async _syncSheetCard(){let e=this.shadowRoot?.querySelector(".sheet-card-mount");if(!e||!this._activeSheet)return;let i=this._getEffective();if(!i)return;let l=null,s="";if(this._activeSheet==="media"?(l=this._buildMediaCardConfig(i),s="media"):this._activeSheet==="card"&&this._activeSheetAction?.card&&(l=this._activeSheetAction.card,s=`card:${JSON.stringify(l)}`),!l)return;if(this._mountedCard&&this._mountedCardKey===s){this.hass&&(this._mountedCard.hass=this.hass),e.contains(this._mountedCard)||(e.innerHTML="",e.appendChild(this._mountedCard));return}this._mountedCardKey=s;let r=null;try{window.loadCardHelpers&&(r=(await window.loadCardHelpers()).createCardElement(l))}catch{r=null}if(!r){let g=String(l.type||""),f=g.startsWith("custom:")?g.slice(7):g;if(f){let o=document.createElement(f);typeof o.setConfig=="function"&&o.setConfig(l),r=o}}if(!r||this._mountedCardKey!==s)return;(this._activeSheet==="media"||this._activeSheetAction?.fill_height)&&(r.style.display="block",r.style.width="100%",r.style.height="100%"),this.hass&&(r.hass=this.hass),this._mountedCard=r;let _=this.shadowRoot?.querySelector(".sheet-card-mount");_&&(_.innerHTML="",_.appendChild(r))}_handleSheetCustomEvent(e){let i=e;if(e.type==="ll-custom"){i.detail?.browser_mod?.service==="browser_mod.close_popup"&&(e.stopPropagation(),this._closeSheet());return}(e.type==="close-dialog"||e.type==="passable-sheet-close"||e.type==="browser_mod.close_popup")&&(e.stopPropagation(),this._closeSheet())}_cycleSpeaker(e,i){i?.stopPropagation();let l=this._getEffectivePlayersInfo();if(this._activeSheet==="media"){let g=l.players;if(g.length<=1)return;let f=this._sheetMediaEntityId||l.active?.entityId,o=g.findIndex(y=>y.entityId===f),d=((o>=0?o:0)+e+g.length)%g.length,m=g[d].entityId;this._sheetMediaEntityId=m,this._manualSpeakerId=m,this._stickyPausedSpeakerId=null,this._mountedCard?.setActiveRoom?.(m);return}let s=l.activePlayers.length>1?l.activePlayers:l.players;if(s.length<=1)return;let r=s.findIndex(g=>g.entityId===l.active?.entityId),_=((r>=0?r:0)+e+s.length)%s.length;this._stickyPausedSpeakerId=null,this._manualSpeakerId=s[_].entityId}_selectSpeaker(e,i){i?.stopPropagation(),this._stickyPausedSpeakerId=null,this._manualSpeakerId=e,this._zonePickerOpen=!1}async _togglePlayPause(e,i){if(e.stopPropagation(),!this.hass)return;let l=this._getEffectivePlayersInfo(),s=i||l.active?.entityId;if(!s)return;let r=l.players.find(w=>w.entityId===s)||null,g=this.hass.states?.[s]?.attributes||{},f=r?.maEntityId||null,o=f?this.hass.states?.[f]:void 0,d=o?.attributes||{};if(r?.isPlaying){this._stickyPausedSpeakerId=r.entityId,this._manualSpeakerId=r.entityId,f&&o?.state==="playing"?await this.hass.callService("media_player","media_pause",{entity_id:f}):await this.hass.callService("media_player","media_pause",{entity_id:s});return}let m=typeof g.media_content_id=="string"?g.media_content_id:"",y=/^https?:\/\/[^/]+:\d+\/(?:single|flow|multi)\//i.test(m),b=String(g.media_playlist||"").toLowerCase()==="music assistant",h=o?.state==="playing"||o?.state==="paused",v=!g.media_title&&!!(d.media_title||d.media_content_id),x=!!(d.media_content_id&&(!g.media_title||d.media_title===g.media_title));if(!!(f&&(h||b||y||v||x))&&f){let w=String(d.media_content_id||""),S=!!(w&&!/^https?:\/\//i.test(w)),A=!!d.active_queue;if(o?.state==="idle"&&!A&&S){await this.hass.callService("music_assistant","play_media",{media_id:w,enqueue:"play"},{entity_id:f});return}try{await this.hass.callService("media_player","media_play",{entity_id:f})}catch(C){if(o?.state==="idle"&&S)await this.hass.callService("music_assistant","play_media",{media_id:w,enqueue:"play"},{entity_id:f});else throw C}return}await this.hass.callService("media_player","media_play_pause",{entity_id:s})}_nextTrack(e,i){if(e.stopPropagation(),!this.hass)return;let l=i||this._getEffectivePlayersInfo().active;if(!l)return;let s=l.maEntityId?this.hass.states?.[l.maEntityId]:void 0,r=l.maEntityId&&s&&(s.state==="playing"||s.state==="paused")?l.maEntityId:l.entityId;r&&this.hass.callService("media_player","media_next_track",{entity_id:r})}_startHold(e){this._holdFired=!1,e&&(this._holdTimer!==null&&clearTimeout(this._holdTimer),this._holdTimer=window.setTimeout(()=>{this._holdFired=!0,M(this,this.hass,e,i=>this._openSheet("card",i))},480))}_cancelHold(){this._holdTimer!==null&&(clearTimeout(this._holdTimer),this._holdTimer=null)}_onRouteClick(e){if(this._holdFired){this._holdFired=!1;return}this._moreOpen=!1,this._zonePickerOpen=!1,e.tap_action?M(this,this.hass,e.tap_action,i=>this._openSheet("card",i)):e.url&&z(e.url)}_renderBadge(e){if(!e.show)return"";let i=e.color?`background:${e.color};`:"",l=["badge-dot",`sev-${e.severity}`,e.text?"has-text":"",e.pulse?"pulse":""].filter(Boolean).join(" ");return n`<span class="${l}" style="${i}">${e.text||""}</span>`}_renderStandaloneButton(e){let i=E(this.hass,e.badge_rules,e.count_entity),l=P(this.hass,e.count_entity);if(e.hide_when_zero&&l===0&&!i.show)return"";let r=["standalone-btn",`variant-${e.variant||"tonal"}`,e.label?"":"icon-only"].filter(Boolean).join(" ");return n`
        <button
          class="${r}"
          title="${e.tooltip||e.label||""}"
          aria-label="${e.label||e.tooltip||"Action"}"
          @pointerdown=${()=>this._startHold(e.hold_action)}
          @pointerup=${()=>this._cancelHold()}
          @pointerleave=${()=>this._cancelHold()}
          @click=${()=>{if(this._holdFired){this._holdFired=!1;return}M(this,this.hass,e.tap_action,_=>this._openSheet("card",_))}}
        >
          <ha-ripple></ha-ripple>
          <ha-icon icon="${e.icon}"></ha-icon>
          ${e.label?n`<span>${e.label}</span>`:""}
          ${this._renderBadge(i)}
        </button>
      `}_renderStandaloneSlots(e){if(!e.length)return"";let i=new Map,l=[];for(let s of e)if(s.group){if(!i.has(s.group)){let r=[];i.set(s.group,r),l.push({type:"group",btns:r})}i.get(s.group).push(s)}else l.push({type:"single",btn:s});return l.map(s=>s.type==="single"?this._renderStandaloneButton(s.btn):n`<div class="standalone-group">${s.btns.map(r=>this._renderStandaloneButton(r))}</div>`)}_renderNavItem(e,i){let l=V(e,this.activePath),s=E(this.hass,e.badge_rules),r=l&&e.active_icon?e.active_icon:e.icon;return n`
        <button
          class="nav-item ${l?"active":""} ${i?"":"no-label"}"
          aria-label="${e.label}"
          aria-current="${l?"page":"false"}"
          @pointerdown=${()=>this._startHold(e.hold_action)}
          @pointerup=${()=>this._cancelHold()}
          @pointerleave=${()=>this._cancelHold()}
          @click=${()=>this._onRouteClick(e)}
        >
          <ha-ripple></ha-ripple>
          <span class="nav-pill-indicator">
            <ha-icon icon="${r}"></ha-icon>
            ${this._renderBadge(s)}
          </span>
          ${i?n`<span class="nav-label">${e.label}</span>`:""}
        </button>
      `}_renderAccessoryRow(e){let i=this._getEffectivePlayersInfo(),l=e.mediaPlayer.enabled&&(i.hasAnyActive||e.mediaPlayer.idle_mode!=="hide"),s=e.accessoryActions.filter(o=>o.hide_when_zero?E(this.hass,o.badge_rules,o.count_entity).show||P(this.hass,o.count_entity)>0:!0);if(!l&&s.length===0)return"";let r=e.mediaPlayer.use_art_colors&&i.hasAnyActive?L(this._artworkPalette):"",_=!i.hasAnyActive&&e.mediaPlayer.idle_mode==="quick_launch",g=ce(i.active),f=i.activePlayers.length>1;return n`
        <div class="accessory-row">
          ${this._zonePickerOpen&&f?n`
                <div
                  class="zone-popover ${this._artworkPalette?"has-art-palette":""}"
                  style="${r}"
                  role="menu"
                  aria-label="Active Speakers"
                >
                  ${i.activePlayers.map(o=>{let d=o.entityId===i.active?.entityId;return n`
                      <div
                        class="zone-popover-row ${d?"active":""}"
                        role="menuitem"
                        tabindex="0"
                        @click=${m=>this._selectSpeaker(o.entityId,m)}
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
                          @click=${m=>this._togglePlayPause(m,o.entityId)}
                        >
                          <ha-icon icon="${o.isPlaying?"mdi:pause":"mdi:play"}"></ha-icon>
                        </button>
                      </div>
                    `})}
                </div>
              `:""}
          ${l?_?n`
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
                    @touchend=${o=>{if(this._touchStartX===null||this._touchStartY===null)return;let d=o.changedTouches[0]?.clientX??this._touchStartX,m=o.changedTouches[0]?.clientY??this._touchStartY,y=d-this._touchStartX,b=m-this._touchStartY;this._touchStartX=null,this._touchStartY=null,f&&Math.abs(y)>36&&Math.abs(y)>Math.abs(b)*1.2&&(this._mediaSwiped=!0,this._cycleSpeaker(y<0?1:-1),window.setTimeout(()=>{this._mediaSwiped=!1},320))}}
                    @click=${()=>{if(this._mediaSwiped){this._mediaSwiped=!1;return}this._openSheet("media")}}
                  >
                    <span class="media-thumb">
                      ${i.active?.artworkUrl?n`<img src="${i.active.artworkUrl}" alt="" />`:n`<ha-icon icon="mdi:speaker"></ha-icon>`}
                    </span>
                    <div class="media-meta">
                      <span class="media-title">${i.active?.title||"Media"}</span>
                      <span class="media-sub">
                        <span>${i.active?.name||""}</span>
                        ${f?n`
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
                      ${f?n`
                            <div class="media-dots" aria-hidden="true">
                              ${i.activePlayers.map(o=>n`<span class="media-dot ${o.entityId===i.active?.entityId?"active":""}"></span>`)}
                            </div>
                          `:""}
                    </div>
                    <div class="media-ctrls">
                      <button
                        class="media-ctrl-btn primary"
                        title="${i.active?.isPlaying?"Pause":"Play"}"
                        aria-label="${i.active?.isPlaying?"Pause":"Play"}"
                        @touchstart=${o=>o.stopPropagation()}
                        @touchend=${o=>o.stopPropagation()}
                        @click=${o=>this._togglePlayPause(o)}
                      >
                        <ha-icon icon="${i.active?.isPlaying?"mdi:pause":"mdi:play"}"></ha-icon>
                      </button>
                      ${i.active?.canNext?n`
                            <button
                              class="media-ctrl-btn"
                              title="Next track"
                              aria-label="Next track"
                              @touchstart=${o=>o.stopPropagation()}
                              @touchend=${o=>o.stopPropagation()}
                              @click=${o=>this._nextTrack(o,i.active)}
                            >
                              <ha-icon icon="mdi:skip-next"></ha-icon>
                            </button>
                          `:""}
                    </div>
                    ${i.active&&i.active.duration>0?n`
                          <div class="media-progress-bar">
                            <div class="media-progress-fill" style="width:${g.toFixed(1)}%;"></div>
                          </div>
                        `:""}
                  </div>
                `:""}
          ${s.map(o=>{let d=E(this.hass,o.badge_rules,o.count_entity),m=d.show&&o.active_icon?o.active_icon:o.icon;return n`
              <button
                class="accessory-btn"
                title="${o.label||""}"
                aria-label="${o.label||"Action"}"
                @pointerdown=${()=>this._startHold(o.hold_action)}
                @pointerup=${()=>this._cancelHold()}
                @pointerleave=${()=>this._cancelHold()}
                @click=${()=>{if(this._holdFired){this._holdFired=!1;return}M(this,this.hass,o.tap_action,y=>this._openSheet("card",y))}}
              >
                <ha-ripple></ha-ripple>
                <ha-icon icon="${m}"></ha-icon>
                ${this._renderBadge(d)}
              </button>
            `})}
        </div>
      `}_renderSheet(e){if(!this._activeSheet)return"";let i=this._activeSheet==="media",l=i||!!this._activeSheetAction?.fill_height,s=i?this._getEffectivePlayersInfo():null,r=i&&s?(this._sheetMediaEntityId?s.players.find(d=>d.entityId===this._sheetMediaEntityId):null)||s.active:null,_=i&&e.mediaPlayer.use_art_colors&&s?.hasAnyActive?L(this._artworkPalette):"",g=i?r?.name||"Media Player":this._activeSheetAction?.title||"Panel",f=i?s?.playingCount?`${s.playingCount} active zone${s.playingCount===1?"":"s"}`:"Music Assistant & Speakers":this._activeSheetAction?.subtitle||"",o=!l&&this._activeSheetAction?.max_height?`max-height:${this._activeSheetAction.max_height};`:"";return n`
        <div
          class="popup-backdrop"
          @click=${d=>{d.target===d.currentTarget&&this._closeSheet()}}
        >
          <div
            class="popup-sheet ${l?"fill-height":""}"
            style="${_}${_?";":""}${o}"
            role="dialog"
            aria-modal="true"
            aria-label="${g}"
            @ll-custom=${d=>this._handleSheetCustomEvent(d)}
            @close-dialog=${d=>this._handleSheetCustomEvent(d)}
            @passable-sheet-close=${d=>this._handleSheetCustomEvent(d)}
            @browser_mod.close_popup=${d=>this._handleSheetCustomEvent(d)}
            @passable-media-room-changed=${d=>{let m=d.detail?.entityId;m&&(this._sheetMediaEntityId=m,this._manualSpeakerId=m,this._stickyPausedSpeakerId=null)}}
          >
            <div class="sheet-drag-handle"></div>
            <div class="popup-header">
              <button class="close-button" aria-label="Close" @click=${()=>this._closeSheet()}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-title-stack">
                <h3>${g}</h3>
                ${f?n`<div class="popup-subtitle">${f}</div>`:""}
              </div>
              ${i&&s&&s.players.length>1?n`
                    <button
                      class="popup-header-action"
                      @click=${d=>this._cycleSpeaker(1,d)}
                    >
                      Switch
                    </button>
                  `:""}
            </div>
            <div class="popup-body ${l?"fill-height":""}">
              <div class="sheet-card-mount"></div>
            </div>
          </div>
        </div>
      `}_estimateNavItemWidth(e,i){return i?Math.max(56,Math.min(76,Math.ceil(14+e.length*6.5))):56}_estimateStandaloneButtonsWidth(e,i){let l=e.filter(f=>{if(!f.hide_when_zero)return!0;let o=E(this.hass,f.badge_rules,f.count_entity);return P(this.hass,f.count_entity)>0||o.show});if(!l.length)return 0;let s=new Map,r=[];for(let f of l)if(f.group){if(!s.has(f.group)){let o=[];s.set(f.group,o),r.push({type:"group",btns:o})}s.get(f.group).push(f)}else r.push({type:"single",btn:f});let _=i==="floating"?8:4,g=0;for(let f of r)if(f.type==="single"){let o=f.btn,d=o.label?Math.max(52,Math.ceil(54+o.label.length*7.5)):i==="docked"?44:52;g+=d+2+_}else{let o=0;for(let d=0;d<f.btns.length;d++){let m=f.btns[d],y=m.label?Math.max(44,Math.ceil(54+m.label.length*7.5)):44;o+=y+(d>0?2:0)}g+=14+o+_}return g}_computePrimaryRouteCount(e,i,l){let s=e.routes.length;if(s===0)return 0;let r=e.isMobile&&e.mobileMaxRoutes>0?Math.min(s,e.mobileMaxRoutes):s;if(e.position==="left"||e.position==="right")return r;let _=(e.style==="floating"?20:12)+4,g=this._estimateStandaloneButtonsWidth(i,e.style)+this._estimateStandaloneButtonsWidth(l,e.style),f=Math.max(0,this._viewportWidth-_-g),o=(m,y)=>{let b=[],h=[];for(let w of m)w.segment_break&&h.length>0&&(b.push(h),h=[]),h.push(w);h.length>0&&b.push(h),b.length===0&&b.push([]);let v=e.style==="floating"?14:4,x=e.style==="floating"?8:9,k=0;for(let w=0;w<b.length;w++){w>0&&(k+=x);let S=b[w],A=v;for(let C=0;C<S.length;C++)A+=this._estimateNavItemWidth(S[C].label,e.showLabels)+(C>0?2:0);y&&w===b.length-1&&(A+=(S.length>0?2:0)+this._estimateNavItemWidth(e.moreLabel,e.showLabels)),k+=A}return k};if(r>=s&&o(e.routes,!1)<=f)return s;let d=Math.min(r,s-1);for(let m=d;m>=1;m--)if(o(e.routes.slice(0,m),!0)<=f)return m;return 1}render(){let e=this._getEffective();if(!e||!e.enabled)return n``;let i=e.standaloneButtons.filter(h=>h.placement==="leading"),l=e.standaloneButtons.filter(h=>h.placement!=="leading"),s=this._computePrimaryRouteCount(e,i,l),r=s<e.routes.length,_=e.routes.slice(0,s),g=e.routes.slice(s),f=g.some(h=>V(h,this.activePath)),o=r?U(this.hass,g):{show:!1,severity:"primary"},d=[],m=[];for(let h of _)h.segment_break&&m.length>0&&(d.push(m),m=[]),m.push(h);m.length>0&&d.push(m);let y=["pn-root",`pos-${e.position}`,`style-${e.style}`,e.glass?"glass":"",this._moreOpen||this._zonePickerOpen?"has-popover":""].filter(Boolean).join(" "),b=e.position==="bottom"||e.position==="top";return n`
        ${this._moreOpen||this._zonePickerOpen?n`<div
              class="popover-scrim"
              @click=${()=>{this._moreOpen=!1,this._zonePickerOpen=!1}}
            ></div>`:""}
        <div class="${y}">
          ${b?this._renderAccessoryRow(e):""}
          <nav class="dock-cluster" aria-label="Dashboard Navigation">
            ${this._renderStandaloneSlots(i)}
            ${d.map((h,v)=>n`
                ${e.style==="docked"&&v>0?n`<span class="segment-divider"></span>`:""}
                <div class="nav-segment">
                  ${h.map(x=>this._renderNavItem(x,e.showLabels))}
                  ${r&&v===d.length-1?n`
                        <button
                          class="nav-item ${f||this._moreOpen?"active":""} ${e.showLabels?"":"no-label"}"
                          aria-label="${e.moreLabel}"
                          aria-expanded="${this._moreOpen?"true":"false"}"
                          @click=${()=>{this._zonePickerOpen=!1,this._moreOpen=!this._moreOpen}}
                        >
                          <ha-ripple></ha-ripple>
                          <span class="nav-pill-indicator">
                            <ha-icon icon="${this._moreOpen?"mdi:close":e.moreIcon}"></ha-icon>
                            ${this._moreOpen?"":this._renderBadge(o)}
                          </span>
                          ${e.showLabels?n`<span class="nav-label">${e.moreLabel}</span>`:""}
                        </button>
                      `:""}
                </div>
              `)}
            ${r&&this._moreOpen?n`
                  <div class="more-popover" role="menu" aria-label="${e.moreLabel}">
                    ${g.map(h=>this._renderNavItem(h,e.showLabels))}
                  </div>
                `:""}
            ${this._renderStandaloneSlots(l)}
          </nav>
        </div>
        ${this._renderSheet(e)}
      `}},p.properties={hass:{attribute:!1},config:{attribute:!1},activePath:{type:String},_viewportWidth:{state:!0},_activeSheet:{state:!0},_activeSheetAction:{state:!0},_moreOpen:{state:!0},_zonePickerOpen:{state:!0},_manualSpeakerId:{state:!0},_sheetMediaEntityId:{state:!0},_stickyPausedSpeakerId:{state:!0},_artworkPalette:{state:!0},_progressTick:{state:!0}},p.styles=X(c),p}window.customCards=window.customCards||[];window.customCards.some(t=>t.type==="passable-navbar-card")||window.customCards.push({type:"passable-navbar-card",name:"Passable Navbar",description:"Material 3 Expressive hybrid global & card navbar with float/dock modes, segmented pills, standalone buttons, album-art mini-player quick-launch, and zero-scroll Passable card sheets.",preview:!1});T(t=>{customElements.get("passable-navbar-shell")||customElements.define("passable-navbar-shell",Q(t)),customElements.get("passable-navbar-card-editor")||customElements.define("passable-navbar-card-editor",q(t)),customElements.get("passable-navbar-card")||customElements.define("passable-navbar-card",O(t)),Y()});})();
