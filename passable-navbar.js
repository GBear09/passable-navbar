/** Passable Navbar v1.0.0 | Material 3 Expressive Hybrid Global & Card Navbar */
"use strict";(()=>{function I(t){var o;let{LitElement:a,html:n,css:r}=t;return o=class extends a{constructor(){super(),this.hass=void 0,this.config=void 0}static getConfigElement(){return document.createElement("passable-navbar-card-editor")}static getStubConfig(){return{type:"custom:passable-navbar-card",style:"floating",position:"bottom",glass:!0,mobile_max_routes:5,routes:[{label:"Home",icon:"mdi:home",url:"/lovelace/0"},{label:"Areas",icon:"mdi:view-dashboard",url:"/lovelace/areas"},{label:"Settings",icon:"mdi:cog",url:"/config/dashboard"}]}}setConfig(e){if(!e||!Array.isArray(e.routes))throw new Error("passable-navbar-card requires a 'routes' array.");this.config={...e}}getGridOptions(){return{columns:12,rows:"auto",min_columns:4}}getCardSize(){return 1}_isGlobalActive(){try{return!!document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.__passableNavbarGlobalActive}catch{return!1}}_isEditMode(){try{return!!document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.lovelace?.editMode}catch{return!1}}render(){if(!this.config)return n``;let e=this._isGlobalActive(),i=this._isEditMode();return e?i?n`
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
      `}},o.properties={hass:{attribute:!1},config:{attribute:!1}},o.styles=r`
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
    `,o}function z(t){var o;let{LitElement:a,html:n,css:r}=t;return o=class extends a{constructor(){super(),this.hass=void 0,this._config=void 0}setConfig(e){this._config={...e}}_valueChanged(e){if(!this._config)return;let i={...this._config,...e.detail.value};this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:i}}))}render(){if(!this.hass||!this._config)return n``;let e=[{name:"style",label:"Navbar Style",selector:{select:{mode:"dropdown",options:[{value:"floating",label:"Floating Pill"},{value:"docked",label:"Docked Edge-to-Edge"}]}}},{name:"position",label:"Position",selector:{select:{mode:"dropdown",options:[{value:"bottom",label:"Bottom"},{value:"left",label:"Left Rail"},{value:"right",label:"Right Rail"},{value:"top",label:"Top"}]}}},{name:"glass",label:"Glass Backdrop Blur",selector:{boolean:{}}},{name:"show_labels",label:"Show Route Labels",selector:{boolean:{}}},{name:"mobile_max_routes",label:"Max Mobile Routes before 'More' (0 = show all)",selector:{number:{min:0,max:8,mode:"box"}}}];return n`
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
      `}},o.properties={hass:{attribute:!1},_config:{state:!0}},o.styles=r`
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
    `,o}function X(){try{return document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("partial-panel-resolver")?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")||null}catch{return null}}function V(){try{return document.querySelector("home-assistant")?.hass}catch{return}}function Q(){let t=window.location.pathname.split("/").filter(Boolean);return t.length>=2?t[t.length-1].toLowerCase():""}function E(t,a){let n=t.shadowRoot;if(!n)return;let r=n.querySelector("#passable-navbar-padding");if(!a){r?.remove();return}r||(r=document.createElement("style"),r.id="passable-navbar-padding",n.appendChild(r));let o=[];a.position==="bottom"&&a.bottomPx>0?o.push(`padding-bottom: calc(${a.bottomPx}px + env(safe-area-inset-bottom, 0px)) !important;`):a.position==="top"&&a.topPx>0?o.push(`padding-top: calc(${a.topPx}px + env(safe-area-inset-top, 0px)) !important;`):a.position==="left"&&a.railPx>0?o.push(`padding-left: ${a.railPx}px !important;`):a.position==="right"&&a.railPx>0&&o.push(`padding-right: ${a.railPx}px !important;`),r.textContent=o.length?`#view, hui-view-container { ${o.join(" ")} box-sizing: border-box !important; }`:""}function q(){if(typeof window>"u"||window.__passableNavbarGlobalStarted)return;window.__passableNavbarGlobalStarted=!0;let t=null,a=null,n,r,o="",u,e=()=>{t&&(t.__passableNavbarGlobalActive=!1,E(t,null)),a&&a.parentNode&&a.parentNode.removeChild(a),a=null,t=null,n=void 0,u=void 0},i=()=>{let s=X();if(!s||!s.shadowRoot){a&&e();return}let c=s.lovelace?.config?.passable_navbar;if(!c||c.enabled===!1){(t===s||a)&&e();return}let l=s.hass||V(),f=!!s.lovelace?.editMode,m=c.hide_in_edit_mode!==!1,p=Q(),d=Array.isArray(c.exclude_views)&&c.exclude_views.some(b=>String(b).toLowerCase()===p);if(s.__passableNavbarGlobalActive=!0,m&&f||d){a&&(a.style.display="none"),E(s,null),u=f;return}if(t!==s||!a||!s.shadowRoot.contains(a)){a&&a.parentNode&&a.parentNode.removeChild(a),t=s;let b=document.createElement("passable-navbar-shell");b.addEventListener("passable-navbar-metrics",y=>{let x=y.detail;t&&E(t,x)}),s.shadowRoot.appendChild(b),a=b,n=void 0,r=void 0,o=""}a.style.display="";let v=window.location.pathname;c!==n&&(a.config=c,n=c),v!==o&&(a.activePath=v,o=v),l&&(l!==r||f!==u)&&(a.hass=l,r=l,u=f)};window.addEventListener("location-changed",()=>setTimeout(i,40)),window.addEventListener("popstate",()=>setTimeout(i,40)),window.addEventListener("ll-rebuild",()=>setTimeout(i,60)),window.setInterval(i,450),i()}function j(){let t=customElements.get("ha-panel-lovelace")||customElements.get("hui-entities-card")||customElements.get("hui-masonry-view")||customElements.get("hc-main");if(!t)return null;let a=Object.getPrototypeOf(t);return!a||!a.prototype?.html||!a.prototype?.css?null:{LitElement:a,html:a.prototype.html,css:a.prototype.css}}function M(t){let a=j();if(a){t(a);return}Promise.race([customElements.whenDefined("ha-panel-lovelace"),customElements.whenDefined("hui-entities-card"),customElements.whenDefined("hui-masonry-view"),customElements.whenDefined("hc-main")]).then(()=>{let n=j();n?t(n):setTimeout(()=>M(t),50)})}function H(t){if(!t)return;let a=t.startsWith("/")?t:`/${t}`;window.location.pathname!==a&&(window.history.pushState(null,"",a),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}function A(t,a,n,r){if(!(!n||n.action==="none"))switch(n.action){case"navigate":{let o=n.navigation_path||n.url;o&&H(o);break}case"url":{let o=n.url_path||n.url;if(!o)break;n.new_tab?window.open(o,"_blank","noopener,noreferrer"):window.location.href=o;break}case"call-service":case"perform-action":{if(!a)break;let o=n.service||n.perform_action;if(!o||!o.includes("."))break;let[u,e]=o.split(".",2),i=n.service_data||n.data||{};a.callService(u,e,i,n.target);break}case"toggle":{let o=n.entity||n.entity_id;if(!a||!o)break;a.callService("homeassistant","toggle",{entity_id:o});break}case"more-info":{let o=n.entity||n.entity_id;if(!o)break;t.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:o}}));break}case"sheet_card":{r(n);break}case"fire-dom-event":{t.dispatchEvent(new CustomEvent("ll-custom",{bubbles:!0,composed:!0,detail:n}));break}default:break}}function J(t,a,n){t/=255,a/=255,n/=255;let r=Math.max(t,a,n),o=Math.min(t,a,n),u=0,e=0,i=(r+o)/2;if(r!==o){let s=r-o;switch(e=i>.5?s/(2-r-o):s/(r+o),r){case t:u=(a-n)/s+(a<n?6:0);break;case a:u=(n-t)/s+2;break;default:u=(t-a)/s+4;break}u/=6}return[Math.round(u*360),Math.round(e*100),Math.round(i*100)]}var C=new Map,Z=40;function F(t,a){if(C.size>=Z){let n=C.keys().next().value;n!==void 0&&C.delete(n)}C.set(t,a)}function ee(t){if(t.startsWith("/")||t.startsWith("data:")||t.startsWith("blob:"))return!0;if(typeof window<"u"&&window.location?.origin)try{return new URL(t,window.location.origin).origin===window.location.origin}catch{return!1}return!1}function te(t,a,n){let r=document.createElement("canvas");r.width=24,r.height=24;let o=r.getContext("2d");if(!o)return null;o.drawImage(t,0,0,24,24);let u=o.getImageData(0,0,24,24).data,e=new Map,i=new Map;for(let d=0;d<u.length;d+=4){if(u[d+3]<180)continue;let[b,y,x]=J(u[d],u[d+1],u[d+2]);if(x<12||x>92)continue;let _=Math.floor(b/15)*15,h=y/100,g=h*h+.15,w=i.get(_)||{score:0,hSum:0,sSum:0,count:0};if(w.score+=g,w.hSum+=b,w.sSum+=y,w.count+=1,i.set(_,w),y>=18&&x>=15&&x<=85){let k=e.get(_)||{score:0,hSum:0,sSum:0,count:0};k.score+=g,k.hSum+=b,k.sSum+=y,k.count+=1,e.set(_,k)}}let s=e.size>0?e:i;if(s.size===0)return null;let c=null;if(s.forEach(d=>{(!c||d.score>c.score)&&(c=d)}),!c)return null;let l=Math.round(c.hSum/c.count),f=Math.round(c.sSum/c.count);if(n){let d=Math.max(22,Math.min(46,f)),v=Math.max(52,Math.min(82,f));return{url:a,dark:!0,bg:`hsl(${l}, ${d}%, 13%)`,surface:`hsl(${l}, ${Math.max(16,d-4)}%, 17%)`,surfaceHigh:`hsl(${l}, ${Math.max(16,d-2)}%, 22%)`,surfaceHighest:`hsl(${l}, ${d}%, 28%)`,accent:`hsl(${l}, ${v}%, 74%)`,onBg:`hsl(${l}, 20%, 92%)`,onMuted:`hsl(${l}, 14%, 72%)`,trackBg:`hsl(${l}, ${Math.max(18,Math.min(38,f))}%, 26%)`,outline:`hsla(${l}, ${d}%, 72%, 0.22)`,primaryContainer:`hsla(${l}, ${v}%, 58%, 0.28)`,onPrimaryContainer:`hsl(${l}, ${Math.min(88,v+10)}%, 90%)`}}let m=Math.max(24,Math.min(48,f)),p=Math.max(55,Math.min(80,f));return{url:a,dark:!1,bg:`hsl(${l}, ${m}%, 92%)`,surface:`hsl(${l}, ${Math.max(18,m-4)}%, 88%)`,surfaceHigh:`hsl(${l}, ${m}%, 84%)`,surfaceHighest:`hsl(${l}, ${m}%, 79%)`,accent:`hsl(${l}, ${p}%, 38%)`,onBg:`hsl(${l}, 25%, 14%)`,onMuted:`hsl(${l}, 18%, 34%)`,trackBg:`hsl(${l}, ${m}%, 80%)`,outline:`hsla(${l}, ${m}%, 28%, 0.2)`,primaryContainer:`hsla(${l}, ${p}%, 44%, 0.22)`,onPrimaryContainer:`hsl(${l}, ${p}%, 20%)`}}function W(t,a,n){if(!t){n(null);return}let r=`${a?"d":"l"}:${t}`;if(C.has(r)){n(C.get(r)??null);return}let o=new Image;ee(t)||(o.crossOrigin="anonymous"),o.onload=()=>{try{let u=te(o,t,a);F(r,u),n(u)}catch{F(r,null),n(null)}},o.onerror=()=>{n(null)},o.src=t}function N(t){return t?[`--mp-bg: ${t.bg}`,`--mp-surface: ${t.surface}`,`--mp-surface-high: ${t.surfaceHigh}`,`--mp-surface-highest: ${t.surfaceHighest}`,`--mp-accent: ${t.accent}`,`--mp-on-bg: ${t.onBg}`,`--mp-on-muted: ${t.onMuted}`,`--mp-track-bg: ${t.trackBg}`,`--mp-outline: ${t.outline}`,`--mp-primary-container: ${t.primaryContainer}`,`--mp-on-primary-container: ${t.onPrimaryContainer}`].join("; "):""}var G={danger:4,warning:3,info:2,primary:2,success:1};function ae(t,a,n){let r=t?.states?.[a];if(r)return n?r.attributes?.[n]:r.state}function R(t,a){if(!t||Array.isArray(a.all)&&a.all.length>0&&!a.all.every(u=>R(t,u))||Array.isArray(a.any)&&a.any.length>0&&!a.any.some(u=>R(t,u)))return!1;if(!a.entity)return!!(Array.isArray(a.all)&&a.all.length>0||Array.isArray(a.any)&&a.any.length>0);let n=ae(t,a.entity,a.attribute);if(n===void 0)return!1;let r=String(n),o=r.toLowerCase();if(a.state!==void 0&&o!==String(a.state).toLowerCase()||Array.isArray(a.state_in)&&a.state_in.length>0&&!a.state_in.some(e=>String(e).toLowerCase()===o)||Array.isArray(a.state_not_in)&&a.state_not_in.length>0&&a.state_not_in.some(e=>String(e).toLowerCase()===o))return!1;if(a.above!==void 0||a.below!==void 0){let u=Number(n);if(!Number.isFinite(u)||a.above!==void 0&&!(u>a.above)||a.below!==void 0&&!(u<a.below))return!1}if(a.regex)try{if(!new RegExp(a.regex,"i").test(r))return!1}catch{return!1}return!0}function $(t,a){if(!t||!a)return 0;let n=t.states?.[a];if(!n)return 0;let r=Number(n.state);return Number.isFinite(r)?Math.max(0,Math.round(r)):0}function S(t,a,n){let r=null,o=-1;if(Array.isArray(a)&&t)for(let u of a){if((u.entity||Array.isArray(u.all)&&u.all.length>0||Array.isArray(u.any)&&u.any.length>0)&&!R(t,u))continue;let i=u.severity||"primary",s=G[i]??1,c=u.text;if(!c&&u.count_entity){let l=$(t,u.count_entity);l>0&&(c=l>99?"99+":String(l))}(!r||s>o)&&(o=s,r={show:!0,severity:i,color:u.color,text:c,icon:u.icon,pulse:u.pulse})}if(r){if(!r.text&&n){let u=$(t,n);u>0&&(r.text=u>99?"99+":String(u))}return r}if(n){let u=$(t,n);if(u>0)return{show:!0,severity:"primary",text:u>99?"99+":String(u)}}return{show:!1,severity:"primary"}}function K(t,a){let n=null,r=-1;for(let o of a){let u=S(t,o.badge_rules);if(!u.show)continue;let e=G[u.severity]??1;(!n||e>r)&&(r=e,n={show:!0,severity:u.severity,color:u.color,pulse:u.pulse})}return n||{show:!1,severity:"primary"}}function L(t,a){let n=t||"all";return n==="never"?!1:n==="all"?!0:n==="mobile"?a:!a}function ne(t,a){if(!Array.isArray(t.users)||t.users.length===0)return!0;let n=String(a?.user?.id||"").trim().toLowerCase(),r=String(a?.user?.name||"").trim().toLowerCase();return!n&&!r?!1:t.users.some(o=>{let u=String(o).trim().toLowerCase();return u&&(u===n||u===r)})}function ie(t,a){return!(typeof t.min_width=="number"&&a<t.min_width||typeof t.max_width=="number"&&a>t.max_width)}function O(t){if(!Array.isArray(t))return[];let a=[];for(let n of t)if(typeof n=="string"){let r=n.trim();r&&a.push({entity_id:r,can_be_grouped:!0})}else n&&typeof n=="object"&&n.entity_id&&a.push({...n,entity_id:n.entity_id.trim(),can_be_grouped:n.can_be_grouped!==!1});return a}function U(t,a,n){let r=typeof t.mobile_breakpoint=="number"?t.mobile_breakpoint:768,o=n<r,u=t.style||"floating",e=t.position||"bottom",i=t.glass!==!1,s=t.show_labels!==!1,c=typeof t.mobile_max_routes=="number"?t.mobile_max_routes:5,l=t.more_label||"More",f=t.more_icon||"mdi:dots-horizontal",m=Array.isArray(t.exclude_views)?[...t.exclude_views]:[],p={enabled:t.auto_padding?.enabled!==!1,bottom_px:t.auto_padding?.bottom_px,top_px:t.auto_padding?.top_px,rail_px:t.auto_padding?.rail_px},d=Array.isArray(t.routes)?t.routes.map(h=>({...h})):[],v=Array.isArray(t.standalone_buttons)?t.standalone_buttons.map(h=>({...h})):[],b=Array.isArray(t.accessory_actions)?t.accessory_actions.map(h=>({...h})):[],y=t.media_player||{},x=O(y.players),_={enabled:y.enabled!==void 0?y.enabled:x.length>0,show_on:y.show_on||"mobile",idle_mode:y.idle_mode||"quick_launch",quick_launch_label:y.quick_launch_label||"Music",quick_launch_icon:y.quick_launch_icon||"mdi:music-note",default_entity:y.default_entity,use_art_colors:y.use_art_colors!==!1,active_when:y.active_when||"playing",players:x,card_options:{...y.card_options||{}}};if(Array.isArray(t.profiles)){for(let h of t.profiles)if(h&&!(!ne(h,a)||!ie(h,n))){if(h.style&&(u=h.style),h.position&&(e=h.position),h.glass!==void 0&&(i=h.glass),h.show_labels!==void 0&&(s=h.show_labels),h.mobile_max_routes!==void 0&&(c=h.mobile_max_routes),h.more_label&&(l=h.more_label),h.more_icon&&(f=h.more_icon),Array.isArray(h.exclude_views)&&(m=[...h.exclude_views]),h.auto_padding&&(p={...p,...h.auto_padding}),h.standalone_buttons&&(v=h.standalone_buttons.map(g=>({...g}))),h.accessory_actions&&(b=h.accessory_actions.map(g=>({...g}))),h.media_player){let g=h.media_player;g.enabled!==void 0&&(_.enabled=g.enabled),g.show_on&&(_.show_on=g.show_on),g.idle_mode&&(_.idle_mode=g.idle_mode),g.quick_launch_label&&(_.quick_launch_label=g.quick_launch_label),g.quick_launch_icon&&(_.quick_launch_icon=g.quick_launch_icon),g.default_entity&&(_.default_entity=g.default_entity),g.use_art_colors!==void 0&&(_.use_art_colors=g.use_art_colors),g.active_when&&(_.active_when=g.active_when),g.players&&(_.players=O(g.players)),g.card_options&&(_.card_options={..._.card_options,...g.card_options})}h.route_overrides&&(d=d.map(g=>{let w=g.id?h.route_overrides?.[g.id]:void 0,k=h.route_overrides?.[g.label.toLowerCase()],B=w||k;return B?{...g,...B}:g}))}}return d=d.filter(h=>!h.hidden),v=v.filter(h=>!h.hidden&&L(h.show_on,o)),b=b.filter(h=>!h.hidden&&L(h.show_on,o)),_.enabled=_.enabled&&_.players.length>0&&L(_.show_on,o),{enabled:t.enabled!==!1,isMobile:o,style:u,position:e,glass:i,showLabels:s,mobileMaxRoutes:c,moreLabel:l,moreIcon:f,hideInEditMode:t.hide_in_edit_mode!==!1,excludeViews:m,autoPadding:p,routes:d,standaloneButtons:v,mediaPlayer:_,accessoryActions:b}}function D(t){return t`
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
  `}function P(t){return(t||"").split("?")[0].split("#")[0].replace(/\/+$/,"")||"/"}function T(t,a){let n=P(a);if(t.url&&P(t.url)===n)return!0;if(Array.isArray(t.match_paths)){for(let r of t.match_paths)if(P(r)===n)return!0}if(Array.isArray(t.match_prefixes))for(let r of t.match_prefixes){let o=P(r);if(o!=="/"&&(n===o||n.startsWith(o+"/")))return!0}return!1}function oe(t,a){let n=t?.states?.[a.entity_id],r=n?.attributes||{},o=a.ma_entity_id||(t?.states?.[`${a.entity_id}_ma`]?`${a.entity_id}_ma`:null),e=(o?t?.states?.[o]:void 0)?.attributes||{},i=n?.state||"unavailable",s=Array.isArray(r.group_members)?r.group_members:[],c=s.length>1&&s[0]!==a.entity_id,l=String(r.media_title||e.media_title||"").trim(),f=String(r.media_artist||e.media_artist||"").trim(),m=String(a.name||r.friendly_name||a.entity_id.replace(/^media_player\./,"")),p=String(r.entity_picture_local||r.entity_picture||e.entity_picture_local||e.entity_picture||""),d=p&&t?.hassUrl&&p.startsWith("/")?t.hassUrl(p):p,v=typeof r.media_duration=="number"&&r.media_duration>0?r.media_duration:typeof e.media_duration=="number"&&e.media_duration>0?e.media_duration:0,b=typeof r.media_position=="number"?r.media_position:typeof e.media_position=="number"?e.media_position:0,y=typeof r.media_position_updated_at=="string"?r.media_position_updated_at:typeof e.media_position_updated_at=="string"?e.media_position_updated_at:null;return{config:a,entityId:a.entity_id,maEntityId:o,name:m,state:i,isPlaying:i==="playing",isPaused:i==="paused",isGroupChild:c,title:l||(i==="playing"?"Playing":i==="paused"?"Paused":m),subtitle:f||m,artworkUrl:d,duration:v,position:b,positionUpdatedAt:y}}function re(t){if(!t||t.duration<=0)return 0;let a=t.position;if(t.isPlaying&&t.positionUpdatedAt){let n=new Date(t.positionUpdatedAt).getTime();Number.isFinite(n)&&(a=a+Math.max(0,(Date.now()-n)/1e3))}return Math.max(0,Math.min(100,a/t.duration*100))}function Y(t){var o;let{LitElement:a,html:n,css:r}=t;return o=class extends a{constructor(){super(),this.hass=void 0,this.config=void 0,this.activePath=typeof window<"u"?window.location.pathname:"/",this._viewportWidth=typeof window<"u"?window.innerWidth:1024,this._activeSheet=null,this._activeSheetAction=null,this._manualSpeakerId=null,this._artworkPalette=null,this._progressTick=0,this._mountedCard=null,this._mountedCardKey="",this._lastArtKey="",this._progressTimer=null,this._resizeHandler=null,this._locationHandler=null,this._keyHandler=null,this._touchStartX=null,this._touchStartY=null,this._holdTimer=null,this._holdFired=!1,this._lastMetricsKey=""}connectedCallback(){super.connectedCallback(),this._viewportWidth=window.innerWidth,this.activePath=window.location.pathname,this._resizeHandler=()=>{Math.abs(window.innerWidth-this._viewportWidth)>=2&&(this._viewportWidth=window.innerWidth,this.requestUpdate())},this._locationHandler=()=>{this.activePath=window.location.pathname,this.requestUpdate()},this._keyHandler=e=>{e.key==="Escape"&&this._activeSheet&&this._closeSheet()},window.addEventListener("resize",this._resizeHandler,{passive:!0}),window.addEventListener("location-changed",this._locationHandler),window.addEventListener("popstate",this._locationHandler),window.addEventListener("keydown",this._keyHandler),this._progressTimer=window.setInterval(()=>{this._getEffectivePlayersInfo().active?.isPlaying&&(this._progressTick+=1)},2e3)}disconnectedCallback(){super.disconnectedCallback(),this._resizeHandler&&window.removeEventListener("resize",this._resizeHandler),this._locationHandler&&(window.removeEventListener("location-changed",this._locationHandler),window.removeEventListener("popstate",this._locationHandler)),this._keyHandler&&window.removeEventListener("keydown",this._keyHandler),this._progressTimer!==null&&(clearInterval(this._progressTimer),this._progressTimer=null),this._holdTimer!==null&&(clearTimeout(this._holdTimer),this._holdTimer=null)}_getEffective(){return this.config?U(this.config,this.hass,this._viewportWidth):null}_getEffectivePlayersInfo(){let e=this._getEffective();if(!e||!e.mediaPlayer.enabled||e.mediaPlayer.players.length===0)return{players:[],active:null,playingCount:0,hasAnyActive:!1};let i=e.mediaPlayer.players.map(d=>oe(this.hass,d)),s=e.mediaPlayer.active_when,c=d=>s==="playing_or_paused"?d.isPlaying||d.isPaused:d.isPlaying,f=i.filter(d=>d.isPlaying&&!d.isGroupChild).length||i.filter(d=>d.isPlaying).length,m=i.some(c),p=null;if(this._manualSpeakerId){let d=i.find(v=>v.entityId===this._manualSpeakerId);d&&(c(d)||!m)&&(p=d)}return p||(p=i.find(d=>c(d)&&!d.isGroupChild)||null),p||(p=i.find(c)||null),!p&&e.mediaPlayer.default_entity&&(p=i.find(d=>d.entityId===e.mediaPlayer.default_entity)||null),p||(p=i[0]||null),{players:i,active:p,playingCount:f,hasAnyActive:m}}_syncArtworkPalette(){let e=this._getEffective(),i=this._getEffectivePlayersInfo(),s=e?.mediaPlayer.use_art_colors!==!1,c=this.hass?.themes?.darkMode!==!1,l=s&&i.hasAnyActive&&i.active?.artworkUrl?i.active.artworkUrl:"",f=`${c?"d":"l"}:${l}`;if(f!==this._lastArtKey){if(this._lastArtKey=f,!l){this._artworkPalette=null;return}W(l,c,m=>{this._lastArtKey===f&&(this._artworkPalette=m)})}}_emitMetrics(){let e=this._getEffective();if(!e)return;let i=this.shadowRoot?.querySelector(".pn-root"),s=0,c=0,l=0;if(e.autoPadding.enabled&&i){let m=i.getBoundingClientRect();e.position==="bottom"?s=e.autoPadding.bottom_px??Math.max(88,Math.ceil(m.height+10)):e.position==="top"?c=e.autoPadding.top_px??Math.max(76,Math.ceil(m.height+10)):l=e.autoPadding.rail_px??Math.max(84,Math.ceil(m.width+12))}let f=`${e.position}|${e.style}|${s}|${c}|${l}`;f!==this._lastMetricsKey&&(this._lastMetricsKey=f,this.dispatchEvent(new CustomEvent("passable-navbar-metrics",{bubbles:!0,composed:!0,detail:{position:e.position,style:e.style,bottomPx:s,topPx:c,railPx:l}})))}updated(){this._syncArtworkPalette(),this._syncSheetCard(),this._emitMetrics()}_openSheet(e,i){this._activeSheet=e,this._activeSheetAction=i||null,this._mountedCardKey=""}_closeSheet(){this._activeSheet=null,this._activeSheetAction=null,this._mountedCard=null,this._mountedCardKey=""}_buildMediaCardConfig(e){return{type:"custom:passable-media-player-card",layout:"hub",mode:"in-card",height:"100%",entity_id:this._getEffectivePlayersInfo().active?.entityId||e.mediaPlayer.default_entity||e.mediaPlayer.players[0]?.entity_id,use_art_colors:e.mediaPlayer.use_art_colors,media_players:e.mediaPlayer.players,options:{player_is_active_when:e.mediaPlayer.active_when,show_volume_step_buttons:!0,transparent_background_on_home:!1,...e.mediaPlayer.card_options||{}}}}async _syncSheetCard(){let e=this.shadowRoot?.querySelector(".sheet-card-mount");if(!e||!this._activeSheet||this._activeSheet==="more")return;let i=this._getEffective();if(!i)return;let s=null,c="";if(this._activeSheet==="media"?(s=this._buildMediaCardConfig(i),c=`media:${String(s.entity_id||"")}`):this._activeSheet==="card"&&this._activeSheetAction?.card&&(s=this._activeSheetAction.card,c=`card:${JSON.stringify(s)}`),!s)return;if(this._mountedCard&&this._mountedCardKey===c){this.hass&&(this._mountedCard.hass=this.hass),e.contains(this._mountedCard)||(e.innerHTML="",e.appendChild(this._mountedCard));return}this._mountedCardKey=c;let l=null;try{window.loadCardHelpers&&(l=(await window.loadCardHelpers()).createCardElement(s))}catch{l=null}if(!l){let m=String(s.type||""),p=m.startsWith("custom:")?m.slice(7):m;if(p){let d=document.createElement(p);typeof d.setConfig=="function"&&d.setConfig(s),l=d}}if(!l||this._mountedCardKey!==c)return;(this._activeSheet==="media"||this._activeSheetAction?.fill_height)&&(l.style.display="block",l.style.width="100%",l.style.height="100%"),this.hass&&(l.hass=this.hass),this._mountedCard=l;let f=this.shadowRoot?.querySelector(".sheet-card-mount");f&&(f.innerHTML="",f.appendChild(l))}_handleSheetCustomEvent(e){let i=e;if(e.type==="ll-custom"){i.detail?.browser_mod?.service==="browser_mod.close_popup"&&(e.stopPropagation(),this._closeSheet());return}(e.type==="close-dialog"||e.type==="passable-sheet-close"||e.type==="browser_mod.close_popup")&&(e.stopPropagation(),this._closeSheet())}_cycleSpeaker(e,i){i?.stopPropagation();let s=this._getEffectivePlayersInfo();if(s.players.length<=1)return;let c=s.hasAnyActive?s.players.filter(p=>p.isPlaying||p.isPaused):s.players,l=c.length>1?c:s.players,f=l.findIndex(p=>p.entityId===s.active?.entityId),m=((f>=0?f:0)+e+l.length)%l.length;this._manualSpeakerId=l[m].entityId}_togglePlayPause(e){if(e.stopPropagation(),!this.hass)return;let s=this._getEffectivePlayersInfo().active;s&&this.hass.callService("media_player","media_play_pause",{entity_id:s.entityId})}_startHold(e){this._holdFired=!1,e&&(this._holdTimer!==null&&clearTimeout(this._holdTimer),this._holdTimer=window.setTimeout(()=>{this._holdFired=!0,A(this,this.hass,e,i=>this._openSheet("card",i))},480))}_cancelHold(){this._holdTimer!==null&&(clearTimeout(this._holdTimer),this._holdTimer=null)}_onRouteClick(e){if(this._holdFired){this._holdFired=!1;return}e.tap_action?A(this,this.hass,e.tap_action,i=>this._openSheet("card",i)):e.url&&H(e.url),this._activeSheet==="more"&&this._closeSheet()}_renderBadge(e){if(!e.show)return"";let i=e.color?`background:${e.color};`:"",s=["badge-dot",`sev-${e.severity}`,e.text?"has-text":"",e.pulse?"pulse":""].filter(Boolean).join(" ");return n`<span class="${s}" style="${i}">${e.text||""}</span>`}_renderStandaloneButton(e){let i=S(this.hass,e.badge_rules,e.count_entity),s=$(this.hass,e.count_entity);if(e.hide_when_zero&&s===0&&!i.show)return"";let l=["standalone-btn",`variant-${e.variant||"tonal"}`,e.label?"":"icon-only"].filter(Boolean).join(" ");return n`
        <button
          class="${l}"
          title="${e.tooltip||e.label||""}"
          aria-label="${e.label||e.tooltip||"Action"}"
          @pointerdown=${()=>this._startHold(e.hold_action)}
          @pointerup=${()=>this._cancelHold()}
          @pointerleave=${()=>this._cancelHold()}
          @click=${()=>{if(this._holdFired){this._holdFired=!1;return}A(this,this.hass,e.tap_action,f=>this._openSheet("card",f))}}
        >
          <ha-ripple></ha-ripple>
          <ha-icon icon="${e.icon}"></ha-icon>
          ${e.label?n`<span>${e.label}</span>`:""}
          ${this._renderBadge(i)}
        </button>
      `}_renderStandaloneSlots(e){if(!e.length)return"";let i=new Map,s=[];for(let c of e)if(c.group){if(!i.has(c.group)){let l=[];i.set(c.group,l),s.push({type:"group",btns:l})}i.get(c.group).push(c)}else s.push({type:"single",btn:c});return s.map(c=>c.type==="single"?this._renderStandaloneButton(c.btn):n`<div class="standalone-group">${c.btns.map(l=>this._renderStandaloneButton(l))}</div>`)}_renderNavItem(e,i){let s=T(e,this.activePath),c=S(this.hass,e.badge_rules),l=s&&e.active_icon?e.active_icon:e.icon;return n`
        <button
          class="nav-item ${s?"active":""} ${i?"":"no-label"}"
          aria-label="${e.label}"
          aria-current="${s?"page":"false"}"
          @pointerdown=${()=>this._startHold(e.hold_action)}
          @pointerup=${()=>this._cancelHold()}
          @pointerleave=${()=>this._cancelHold()}
          @click=${()=>this._onRouteClick(e)}
        >
          <ha-ripple></ha-ripple>
          <span class="nav-pill-indicator">
            <ha-icon icon="${l}"></ha-icon>
            ${this._renderBadge(c)}
          </span>
          ${i?n`<span class="nav-label">${e.label}</span>`:""}
        </button>
      `}_renderAccessoryRow(e){let i=this._getEffectivePlayersInfo(),s=e.mediaPlayer.enabled&&(i.hasAnyActive||e.mediaPlayer.idle_mode!=="hide"),c=e.accessoryActions.filter(p=>p.hide_when_zero?S(this.hass,p.badge_rules,p.count_entity).show||$(this.hass,p.count_entity)>0:!0);if(!s&&c.length===0)return"";let l=e.mediaPlayer.use_art_colors&&i.hasAnyActive?N(this._artworkPalette):"",f=!i.hasAnyActive&&e.mediaPlayer.idle_mode==="quick_launch",m=re(i.active);return n`
        <div class="accessory-row">
          ${s?f?n`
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
                    style="${l}"
                    role="button"
                    tabindex="0"
                    aria-label="Open Media Player"
                    @touchstart=${p=>{this._touchStartX=p.touches[0]?.clientX??null}}
                    @touchend=${p=>{if(this._touchStartX===null)return;let v=(p.changedTouches[0]?.clientX??this._touchStartX)-this._touchStartX;this._touchStartX=null,Math.abs(v)>42&&this._cycleSpeaker(v<0?1:-1)}}
                    @click=${()=>this._openSheet("media")}
                  >
                    <span class="media-thumb">
                      ${i.active?.artworkUrl?n`<img src="${i.active.artworkUrl}" alt="" />`:n`<ha-icon icon="mdi:speaker"></ha-icon>`}
                    </span>
                    <div class="media-meta">
                      <span class="media-title">${i.active?.title||"Media"}</span>
                      <span class="media-sub">
                        <span>${i.active?.name||""}</span>
                        ${i.playingCount>1?n`<span class="zone-chip">${i.playingCount} playing</span>`:""}
                      </span>
                    </div>
                    ${i.players.length>1?n`
                          <button
                            class="media-ctrl-btn"
                            title="Switch active speaker"
                            aria-label="Switch active speaker"
                            @click=${p=>this._cycleSpeaker(1,p)}
                          >
                            <ha-icon icon="mdi:chevron-right"></ha-icon>
                          </button>
                        `:""}
                    <button
                      class="media-ctrl-btn primary"
                      title="${i.active?.isPlaying?"Pause":"Play"}"
                      aria-label="${i.active?.isPlaying?"Pause":"Play"}"
                      @click=${p=>this._togglePlayPause(p)}
                    >
                      <ha-icon icon="${i.active?.isPlaying?"mdi:pause":"mdi:play"}"></ha-icon>
                    </button>
                    ${i.active&&i.active.duration>0?n`
                          <div class="media-progress-bar">
                            <div class="media-progress-fill" style="width:${m.toFixed(1)}%;"></div>
                          </div>
                        `:""}
                  </div>
                `:""}
          ${c.map(p=>{let d=S(this.hass,p.badge_rules,p.count_entity),v=d.show&&p.active_icon?p.active_icon:p.icon;return n`
              <button
                class="accessory-btn"
                title="${p.label||""}"
                aria-label="${p.label||"Action"}"
                @pointerdown=${()=>this._startHold(p.hold_action)}
                @pointerup=${()=>this._cancelHold()}
                @pointerleave=${()=>this._cancelHold()}
                @click=${()=>{if(this._holdFired){this._holdFired=!1;return}A(this,this.hass,p.tap_action,b=>this._openSheet("card",b))}}
              >
                <ha-ripple></ha-ripple>
                <ha-icon icon="${v}"></ha-icon>
                ${this._renderBadge(d)}
              </button>
            `})}
        </div>
      `}_renderSheet(e){if(!this._activeSheet)return"";if(this._activeSheet==="more"){let d=e.routes.slice(e.mobileMaxRoutes);return n`
          <div
            class="popup-backdrop"
            @click=${v=>{v.target===v.currentTarget&&this._closeSheet()}}
          >
            <div class="popup-sheet" role="dialog" aria-modal="true" aria-label="More Navigation">
              <div class="sheet-drag-handle"></div>
              <div class="popup-header">
                <button class="close-button" aria-label="Close" @click=${()=>this._closeSheet()}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
                <div class="popup-title-stack">
                  <h3>${e.moreLabel}</h3>
                  <div class="popup-subtitle">Additional destinations</div>
                </div>
              </div>
              <div class="popup-body">
                <div class="more-grid">
                  ${d.map(v=>{let b=T(v,this.activePath),y=S(this.hass,v.badge_rules);return n`
                      <button
                        class="more-tile ${b?"active":""}"
                        @click=${()=>this._onRouteClick(v)}
                      >
                        <ha-icon icon="${b&&v.active_icon?v.active_icon:v.icon}"></ha-icon>
                        <span class="more-tile-label">${v.label}</span>
                        ${this._renderBadge(y)}
                      </button>
                    `})}
                </div>
              </div>
            </div>
          </div>
        `}let i=this._activeSheet==="media",s=i||!!this._activeSheetAction?.fill_height,c=i?this._getEffectivePlayersInfo():null,l=i&&e.mediaPlayer.use_art_colors&&c?.hasAnyActive?N(this._artworkPalette):"",f=i?c?.active?.name||"Media Player":this._activeSheetAction?.title||"Panel",m=i?c?.playingCount?`${c.playingCount} active zone${c.playingCount===1?"":"s"}`:"Music Assistant & Speakers":this._activeSheetAction?.subtitle||"",p=!s&&this._activeSheetAction?.max_height?`max-height:${this._activeSheetAction.max_height};`:"";return n`
        <div
          class="popup-backdrop"
          @click=${d=>{d.target===d.currentTarget&&this._closeSheet()}}
        >
          <div
            class="popup-sheet ${s?"fill-height":""}"
            style="${l}${l?";":""}${p}"
            role="dialog"
            aria-modal="true"
            aria-label="${f}"
            @ll-custom=${d=>this._handleSheetCustomEvent(d)}
            @close-dialog=${d=>this._handleSheetCustomEvent(d)}
            @passable-sheet-close=${d=>this._handleSheetCustomEvent(d)}
            @browser_mod.close_popup=${d=>this._handleSheetCustomEvent(d)}
          >
            <div
              class="sheet-drag-handle"
              @touchstart=${d=>{this._touchStartY=d.touches[0]?.clientY??null}}
              @touchend=${d=>{if(this._touchStartY===null)return;let b=(d.changedTouches[0]?.clientY??this._touchStartY)-this._touchStartY;this._touchStartY=null,b>55&&this._closeSheet()}}
            ></div>
            <div class="popup-header">
              <button class="close-button" aria-label="Close" @click=${()=>this._closeSheet()}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-title-stack">
                <h3>${f}</h3>
                ${m?n`<div class="popup-subtitle">${m}</div>`:""}
              </div>
              ${i&&c&&c.players.length>1?n`
                    <button
                      class="popup-header-action"
                      @click=${d=>this._cycleSpeaker(1,d)}
                    >
                      Switch
                    </button>
                  `:""}
            </div>
            <div class="popup-body ${s?"fill-height":""}">
              <div class="sheet-card-mount"></div>
            </div>
          </div>
        </div>
      `}render(){let e=this._getEffective();if(!e||!e.enabled)return n``;let i=e.isMobile&&e.mobileMaxRoutes>0&&e.routes.length>e.mobileMaxRoutes,s=i?e.routes.slice(0,e.mobileMaxRoutes):e.routes,c=i?e.routes.slice(e.mobileMaxRoutes):[],l=c.some(x=>T(x,this.activePath)),f=i?K(this.hass,c):{show:!1,severity:"primary"},m=[],p=[];for(let x of s)x.segment_break&&p.length>0&&(m.push(p),p=[]),p.push(x);p.length>0&&m.push(p);let d=e.standaloneButtons.filter(x=>x.placement==="leading"),v=e.standaloneButtons.filter(x=>x.placement!=="leading"),b=["pn-root",`pos-${e.position}`,`style-${e.style}`,e.glass?"glass":""].filter(Boolean).join(" "),y=e.position==="bottom"||e.position==="top";return n`
        <div class="${b}">
          ${y?this._renderAccessoryRow(e):""}
          <nav class="dock-cluster" aria-label="Dashboard Navigation">
            ${this._renderStandaloneSlots(d)}
            ${m.map((x,_)=>n`
                ${e.style==="docked"&&_>0?n`<span class="segment-divider"></span>`:""}
                <div class="nav-segment">
                  ${x.map(h=>this._renderNavItem(h,e.showLabels))}
                  ${i&&_===m.length-1?n`
                        <button
                          class="nav-item ${l?"active":""} ${e.showLabels?"":"no-label"}"
                          aria-label="${e.moreLabel}"
                          @click=${()=>this._openSheet("more")}
                        >
                          <ha-ripple></ha-ripple>
                          <span class="nav-pill-indicator">
                            <ha-icon icon="${e.moreIcon}"></ha-icon>
                            ${this._renderBadge(f)}
                          </span>
                          ${e.showLabels?n`<span class="nav-label">${e.moreLabel}</span>`:""}
                        </button>
                      `:""}
                </div>
              `)}
            ${this._renderStandaloneSlots(v)}
          </nav>
        </div>
        ${this._renderSheet(e)}
      `}},o.properties={hass:{attribute:!1},config:{attribute:!1},activePath:{type:String},_viewportWidth:{state:!0},_activeSheet:{state:!0},_activeSheetAction:{state:!0},_manualSpeakerId:{state:!0},_artworkPalette:{state:!0},_progressTick:{state:!0}},o.styles=D(r),o}window.customCards=window.customCards||[];window.customCards.some(t=>t.type==="passable-navbar-card")||window.customCards.push({type:"passable-navbar-card",name:"Passable Navbar",description:"Material 3 Expressive hybrid global & card navbar with float/dock modes, segmented pills, standalone buttons, album-art mini-player quick-launch, and zero-scroll Passable card sheets.",preview:!1});M(t=>{customElements.get("passable-navbar-shell")||customElements.define("passable-navbar-shell",Y(t)),customElements.get("passable-navbar-card-editor")||customElements.define("passable-navbar-card-editor",z(t)),customElements.get("passable-navbar-card")||customElements.define("passable-navbar-card",I(t)),q()});})();
