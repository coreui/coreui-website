import"./chunk-oNsce7t3.js";import"./chunk-Cm0HF-5L.js";import{t as $}from"./chunk-7uzerMpk.js";import{t as c}from"./chunk-DKIZhRzl.js";import{$ as MV,Eo as xC,F as I1,Ia as hu,Lt as Z2,Mi as Nm,Pi as Nt,Ri as Pb,U as Jc,Wa as kC,Xn as pV,Xt as c2,Ya as lw,Zt as cV,_a as ay,ao as oy,bt as U2,cr as uV,dr as vy,gn as gV,ir as t1,lt as Q2,nn as dV,qa as ls,tr as rV,vn as h2,vr as xo,yn as hV,yo as sy,z as Io,zi as Pm,zn as mV}from"./main-BFGLZCUJ.js";var G=class u{constructor(){this.basicVisible=Nt(!1);this.offcanvasVisible=Nt(!1);this.triggerCount=Nt(0)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=Pb({type:u,selectors:[[`app-search-button`]],decls:160,vars:4,consts:[[`xs`,`12`],[`href`,`components/search-button`,`title`,`Search Button`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/search-button#basic-example`],[`aria-label`,`Open search dialog`,`aria-controls`,`search-button-basic-example`,3,`trigger`],[`id`,`search-button-basic-example`,`aria-labelledby`,`search-button-basic-example-title`,3,`visibleChange`,`visible`],[`cModalTitle`,``,`id`,`search-button-basic-example-title`,1,`w-100`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search`,`aria-label`,`Search`],[1,`text-body-secondary`,`small`,`mb-2`],[`cListGroup`,``,`flush`,``],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`],[`color`,`secondary`,`shape`,`rounded-pill`],[`href`,`components/search-button#custom-shortcut`],[`placeholder`,`Command palette`,`shortcut`,`meta+i,ctrl+i`,`aria-label`,`Open command palette`,3,`trigger`],[`color`,`info`,1,`mt-3`,`mb-0`],[`href`,`components/search-button#launch-an-offcanvas`],[`shortcut`,`meta+shift+o,ctrl+shift+o`,`aria-label`,`Open search panel`,`aria-controls`,`search-button-offcanvas-example`,3,`trigger`],[`id`,`search-button-offcanvas-example`,`placement`,`end`,3,`visibleChange`,`visible`],[`cOffcanvasTitle`,``],[`cButtonClose`,``,1,`text-reset`,3,`click`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search...`,`aria-label`,`Search in panel`,1,`mb-3`],[1,`mb-0`]],template:function(l,i){l&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Search Button`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Basic example`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,3),xC(20,`
          Use `),ls(21,`code`),xC(22,`c-search-button`),hu(),xC(23,` as the entry point for a controlled search dialog. Listen
          for `),ls(24,`code`),xC(25,`(trigger)`),hu(),xC(26,` \u2014 emitted on click or on the keyboard shortcut \u2014 to open a
          `),ls(27,`code`),xC(28,`c-modal`),hu(),xC(29,` you own.
        `),hu(),xC(30,`
        `),ls(31,`app-docs-example`,4),xC(32,`
          `),ls(33,`c-search-button`,5),Pm(`trigger`,function(){return i.basicVisible.set(!0)}),hu(),xC(34,`
          `),ls(35,`c-modal`,6),ay(`visibleChange`,function(a){return kC(i.basicVisible,a)||(i.basicVisible=a),a}),xC(36,`
            `),ls(37,`c-modal-header`),xC(38,`
              `),ls(39,`h5`,7),xC(40,`
                `),Nm(41,`input`,8),xC(42,`
              `),hu(),xC(43,`
            `),hu(),xC(44,`
            `),ls(45,`c-modal-body`),xC(46,`
              `),ls(47,`p`,9),xC(48,`Recent searches`),hu(),xC(49,`
              `),ls(50,`div`,10),xC(51,`
                `),ls(52,`button`,11),xC(53,`
                  CoreUI components overview
                  `),ls(54,`c-badge`,12),xC(55,`Open`),hu(),xC(56,`
                `),hu(),xC(57,`
                `),ls(58,`button`,11),xC(59,`
                  Modal dialog examples
                  `),ls(60,`c-badge`,12),xC(61,`Open`),hu(),xC(62,`
                `),hu(),xC(63,`
                `),ls(64,`button`,11),xC(65,`
                  Sidebar navigation customization
                  `),ls(66,`c-badge`,12),xC(67,`Open`),hu(),xC(68,`
                `),hu(),xC(69,`
              `),hu(),xC(70,`
            `),hu(),xC(71,`
          `),hu(),xC(72,`
        `),hu(),xC(73,`
      `),hu(),xC(74,`
    `),hu(),xC(75,`

    `),ls(76,`c-card`,2),xC(77,`
      `),ls(78,`c-card-header`),xC(79,`
        `),ls(80,`strong`),xC(81,`Angular Search Button`),hu(),xC(82,` `),ls(83,`small`),xC(84,`Custom shortcut`),hu(),xC(85,`
      `),hu(),xC(86,`
      `),ls(87,`c-card-body`),xC(88,`
        `),ls(89,`p`,3),xC(90,`
          Configure `),ls(91,`code`),xC(92,`shortcut`),hu(),xC(93,` to match your command palette or product conventions, and
          customize the `),ls(94,`code`),xC(95,`placeholder`),hu(),xC(96,` text.
        `),hu(),xC(97,`
        `),ls(98,`app-docs-example`,13),xC(99,`
          `),ls(100,`div`),xC(101,`
            `),ls(102,`c-search-button`,14),Pm(`trigger`,function(){return i.triggerCount.update(a=>a+1)}),hu(),xC(103,`
            `),ls(104,`c-alert`,15),xC(105),hu(),xC(106,`
          `),hu(),xC(107,`
        `),hu(),xC(108,`
      `),hu(),xC(109,`
    `),hu(),xC(110,`

    `),ls(111,`c-card`,2),xC(112,`
      `),ls(113,`c-card-header`),xC(114,`
        `),ls(115,`strong`),xC(116,`Angular Search Button`),hu(),xC(117,` `),ls(118,`small`),xC(119,`Launch an offcanvas`),hu(),xC(120,`
      `),hu(),xC(121,`
      `),ls(122,`c-card-body`),xC(123,`
        `),ls(124,`p`,3),xC(125,`
          `),ls(126,`code`),xC(127,`c-search-button`),hu(),xC(128,` is a trigger only — pair it with a `),ls(129,`code`),xC(130,`c-offcanvas`),hu(),xC(131,`
          instead of a modal when you want a docked panel for quick navigation or command results.
        `),hu(),xC(132,`
        `),ls(133,`app-docs-example`,16),xC(134,`
          `),ls(135,`c-search-button`,17),Pm(`trigger`,function(){return i.offcanvasVisible.set(!0)}),hu(),xC(136,`
          `),ls(137,`c-offcanvas`,18),ay(`visibleChange`,function(a){return kC(i.offcanvasVisible,a)||(i.offcanvasVisible=a),a}),xC(138,`
            `),ls(139,`c-offcanvas-header`),xC(140,`
              `),ls(141,`h5`,19),xC(142,`Search panel`),hu(),xC(143,`
              `),ls(144,`button`,20),Pm(`click`,function(){return i.offcanvasVisible.set(!1)}),hu(),xC(145,`
            `),hu(),xC(146,`
            `),ls(147,`c-offcanvas-body`),xC(148,`
              `),Nm(149,`input`,21),xC(150,`
              `),ls(151,`p`,22),xC(152,`Use this space for filters, recent searches, or command shortcuts.`),hu(),xC(153,`
            `),hu(),xC(154,`
          `),hu(),xC(155,`
        `),hu(),xC(156,`
      `),hu(),xC(157,`
    `),hu(),xC(158,`
  `),hu(),xC(159,`
`),hu()),l&2&&(lw(35),sy(`visible`,i.basicVisible),lw(70),oy(`
              Triggered `,i.triggerCount(),` `,i.triggerCount()===1?`time`:`times`,` with click
              or shortcut.
            `),lw(32),sy(`visible`,i.offcanvasVisible))},dependencies:[U2,I1,Io,t1,xo,$,c,MV,uV,cV,dV,rV,Jc,Q2,Z2,h2,pV,gV,hV,mV,vy,c2],encapsulation:2})}};export{G as AppSearchButtonComponent};