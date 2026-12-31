import{i}from"./_router_module-chunk.Bq5WKZMH.js";import{Fr as _,Jt as n,Ot as y,ir as e,jn as a,kt as o,ln as s,mn as c,pn as l}from"./common.Bk-lW889.js";import{Sn as u,_n as d,bn as f,gn as p,vn as m,xn as h,yn as g}from"./coreui-angular-pro.CheTDmlJ.js";import{t}from"./cil-puzzle.Bof4v2Uy.js";import{t as v}from"./cil-speedometer.BR3zIgfo.js";import{r}from"./coreui-icons-angular.BUY6I_3O.js";var b=[{title:!0,name:`Nav Title`},{name:`Nav item`,iconComponent:{name:`cilSpeedometer`}},{name:`With badge`,iconComponent:{name:`cilSpeedometer`},badge:{text:`NEW`,color:`primary`}},{name:`Nav dropdown`,iconComponent:{name:`cilPuzzle`},children:[{name:`Nav dropdown item`,url:`./`,iconComponent:{name:`cilPuzzle`}},{name:`Nav dropdown item`,url:`./`,iconComponent:{name:`cilPuzzle`}}]}],x=class i{constructor(){this.navItems=b,_(r).icons={cilPuzzle:t,cilSpeedometer:v}}static{this.ɵfac=function(_){return new(_||i)}}static{this.ɵcmp=n({type:i,selectors:[[`docs-sidebar-nav-items`]],features:[y([r])],decls:7,vars:1,consts:[[`visible`,``,`id`,`sidebarNavItems`,1,`border-end`],[1,`border-bottom`],[3,`navItems`],[`cSidebarToggle`,`sidebarNavItems`,`toggle`,`unfoldable`,1,`border-top`,2,`cursor`,`pointer`],[`cSidebarToggler`,``,`aria-label`,`Toggle sidebar fold`]],template:function(i,_){i&1&&(c(0,`c-sidebar`,0)(1,`c-sidebar-header`,1)(2,`c-sidebar-brand`),e(3,`Sidebar Brand`),l()(),s(4,`c-sidebar-nav`,2),c(5,`c-sidebar-footer`,3),s(6,`button`,4),l()()),i&2&&(o(4),a(`navItems`,_.navItems))},dependencies:[d,g,p,f,m,h,u],styles:[`[_nghost-%COMP%]   .sidebar[_ngcontent-%COMP%] {
  position: relative;
  bottom: 0;
}
[_nghost-%COMP%]   .sidebar-narrow-unfoldable[_ngcontent-%COMP%] {
  position: sticky;
}

.docs-example[_ngcontent-%COMP%] {
  --%NS%cd-example-padding: 0;
}`]})}};x.clientProviders=[i([])];export{x as SidebarNavItemsComponent,b as navItems};