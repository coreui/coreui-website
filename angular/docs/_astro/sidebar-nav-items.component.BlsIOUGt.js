import{i}from"./_router_module-chunk.DtNE1spM.js";import{Jt as _,Ot as n,Pr as y,jn as e,kt as a,ln as o,mn as s,pn as c,rr as l}from"./common.DhKysgQQ.js";import{_n as u,bn as d,gn as f,hn as p,vn as m,xn as h,yn as g}from"./coreui-angular-pro.DQTMRQ98.js";import{t}from"./cil-puzzle.Bof4v2Uy.js";import{t as v}from"./cil-speedometer.BR3zIgfo.js";import{r}from"./coreui-icons-angular.BbGGPHft.js";var b=[{title:!0,name:`Nav Title`},{name:`Nav item`,iconComponent:{name:`cilSpeedometer`}},{name:`With badge`,iconComponent:{name:`cilSpeedometer`},badge:{text:`NEW`,color:`primary`}},{name:`Nav dropdown`,iconComponent:{name:`cilPuzzle`},children:[{name:`Nav dropdown item`,url:`./`,iconComponent:{name:`cilPuzzle`}},{name:`Nav dropdown item`,url:`./`,iconComponent:{name:`cilPuzzle`}}]}],x=class i{constructor(){this.navItems=b,y(r).icons={cilPuzzle:t,cilSpeedometer:v}}static{this.ɵfac=function(_){return new(_||i)}}static{this.ɵcmp=_({type:i,selectors:[[`docs-sidebar-nav-items`]],features:[n([r])],decls:7,vars:1,consts:[[`visible`,``,`id`,`sidebarNavItems`,1,`border-end`],[1,`border-bottom`],[3,`navItems`],[`cSidebarToggle`,`sidebarNavItems`,`toggle`,`unfoldable`,1,`border-top`,2,`cursor`,`pointer`],[`cSidebarToggler`,``,`aria-label`,`Toggle sidebar fold`]],template:function(i,_){i&1&&(s(0,`c-sidebar`,0)(1,`c-sidebar-header`,1)(2,`c-sidebar-brand`),l(3,`Sidebar Brand`),c()(),o(4,`c-sidebar-nav`,2),s(5,`c-sidebar-footer`,3),o(6,`button`,4),c()()),i&2&&(a(4),e(`navItems`,_.navItems))},dependencies:[f,m,p,g,u,d,h],styles:[`[_nghost-%COMP%]   .sidebar[_ngcontent-%COMP%] {
  position: relative;
  bottom: 0;
}
[_nghost-%COMP%]   .sidebar-narrow-unfoldable[_ngcontent-%COMP%] {
  position: sticky;
}

.docs-example[_ngcontent-%COMP%] {
  --%NS%cd-example-padding: 0;
}`]})}};x.clientProviders=[i([])];export{x as SidebarNavItemsComponent,b as navItems};