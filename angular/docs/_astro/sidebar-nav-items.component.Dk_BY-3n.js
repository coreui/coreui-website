import{i as e}from"./_router_module-chunk.B4U6zzUq.js";import{At as t,Ir as n,Mn as r,Yt as i,hn as a,ir as o,kt as s,mn as c,un as l}from"./common.Dr8Sj-vM.js";import{_n as u,bn as d,gn as f,hn as p,vn as m,xn as h,yn as g}from"./coreui-angular-pro.CAdIXPTN.js";import{t as _}from"./cil-puzzle.Bof4v2Uy.js";import{t as v}from"./cil-speedometer.BR3zIgfo.js";import{r as y}from"./coreui-icons-angular.Bwdy5T9b.js";var b=[{title:!0,name:`Nav Title`},{name:`Nav item`,iconComponent:{name:`cilSpeedometer`}},{name:`With badge`,iconComponent:{name:`cilSpeedometer`},badge:{text:`NEW`,color:`primary`}},{name:`Nav dropdown`,iconComponent:{name:`cilPuzzle`},children:[{name:`Nav dropdown item`,url:`./`,iconComponent:{name:`cilPuzzle`}},{name:`Nav dropdown item`,url:`./`,iconComponent:{name:`cilPuzzle`}}]}],x=class e{constructor(){this.navItems=b,n(y).icons={cilPuzzle:_,cilSpeedometer:v}}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=i({type:e,selectors:[[`docs-sidebar-nav-items`]],features:[s([y])],decls:7,vars:1,consts:[[`visible`,``,`id`,`sidebarNavItems`,1,`border-end`],[1,`border-bottom`],[3,`navItems`],[`cSidebarToggle`,`sidebarNavItems`,`toggle`,`unfoldable`,1,`border-top`,2,`cursor`,`pointer`],[`cSidebarToggler`,``,`aria-label`,`Toggle sidebar fold`]],template:function(e,n){e&1&&(a(0,`c-sidebar`,0)(1,`c-sidebar-header`,1)(2,`c-sidebar-brand`),o(3,`Sidebar Brand`),c()(),l(4,`c-sidebar-nav`,2),a(5,`c-sidebar-footer`,3),l(6,`button`,4),c()()),e&2&&(t(4),r(`navItems`,n.navItems))},dependencies:[f,m,p,g,u,d,h],styles:[`[_nghost-%COMP%]   .sidebar[_ngcontent-%COMP%] {
  position: relative;
  bottom: 0;
}
[_nghost-%COMP%]   .sidebar-narrow-unfoldable[_ngcontent-%COMP%] {
  position: sticky;
}

.docs-example[_ngcontent-%COMP%] {
  --%NS%cd-example-padding: 0;
}`]})}};x.clientProviders=[e([])];export{x as SidebarNavItemsComponent,b as navItems};