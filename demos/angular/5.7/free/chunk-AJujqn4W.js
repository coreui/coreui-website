import{t as E}from"./chunk-CJ09X4a3.js";import{t as c}from"./chunk-B2ea2GnE.js";import{$t as S,A as F,Ai as sce,Gi as vL,Hi as ue,L as Gle,On as Za,Pr as ice,Qr as mE,S as E$1,Un as ale,Vn as ace,W as Hle,Zn as cce,_i as pE,_n as Xa,a as A,br as gce,ct as L,fi as oce,jt as Oe,la as xle,ln as UU,lr as ele,ma as ye,mn as Wle,qr as lce,sr as ece,v as DU,vr as gE,wi as rce,zn as _x}from"./main-TH7QW54T.js";var G=class u{constructor(){this.basicVisible=E$1(!1);this.offcanvasVisible=E$1(!1);this.triggerCount=E$1(0)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=A({type:u,selectors:[[`app-search-button`]],decls:160,vars:4,consts:[[`xs`,`12`],[`href`,`components/search-button`,`title`,`Search Button`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/search-button#basic-example`],[`aria-label`,`Open search dialog`,`aria-controls`,`search-button-basic-example`,3,`trigger`],[`id`,`search-button-basic-example`,`aria-labelledby`,`search-button-basic-example-title`,3,`visibleChange`,`visible`],[`cModalTitle`,``,`id`,`search-button-basic-example-title`,1,`w-100`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search`,`aria-label`,`Search`],[1,`text-body-secondary`,`small`,`mb-2`],[`cListGroup`,``,`flush`,``],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`],[`color`,`secondary`,`shape`,`rounded-pill`],[`href`,`components/search-button#custom-shortcut`],[`placeholder`,`Command palette`,`shortcut`,`meta+i,ctrl+i`,`aria-label`,`Open command palette`,3,`trigger`],[`color`,`info`,1,`mt-3`,`mb-0`],[`href`,`components/search-button#launch-an-offcanvas`],[`shortcut`,`meta+shift+o,ctrl+shift+o`,`aria-label`,`Open search panel`,`aria-controls`,`search-button-offcanvas-example`,3,`trigger`],[`aria-labelledby`,`search-button-offcanvas-example-title`,`id`,`search-button-offcanvas-example`,`placement`,`end`,3,`visibleChange`,`visible`],[`cOffcanvasTitle`,``,`id`,`search-button-offcanvas-example-title`],[`cButtonClose`,``,1,`text-reset`,3,`click`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search...`,`aria-label`,`Search in panel`,1,`mb-3`],[1,`mb-0`]],template:function(l,i){l&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular Search Button`),L(),ye(12,` `),F(13,`small`),ye(14,`Basic example`),L(),ye(15,`
      `),L(),ye(16,`
      `),F(17,`c-card-body`),ye(18,`
        `),F(19,`p`,3),ye(20,`
          Use `),F(21,`code`),ye(22,`c-search-button`),L(),ye(23,` as the entry point for a controlled search dialog. Listen
          for `),F(24,`code`),ye(25,`(trigger)`),L(),ye(26,` \u2014 emitted on click or on the keyboard shortcut \u2014 to open a
          `),F(27,`code`),ye(28,`c-modal`),L(),ye(29,` you own.
        `),L(),ye(30,`
        `),F(31,`app-docs-example`,4),ye(32,`
          `),F(33,`c-search-button`,5),ue(`trigger`,function(){return i.basicVisible.set(!0)}),L(),ye(34,`
          `),F(35,`c-modal`,6),mE(`visibleChange`,function(a){return vL(i.basicVisible,a)||(i.basicVisible=a),a}),ye(36,`
            `),F(37,`c-modal-header`),ye(38,`
              `),F(39,`h5`,7),ye(40,`
                `),Oe(41,`input`,8),ye(42,`
              `),L(),ye(43,`
            `),L(),ye(44,`
            `),F(45,`c-modal-body`),ye(46,`
              `),F(47,`p`,9),ye(48,`Recent searches`),L(),ye(49,`
              `),F(50,`div`,10),ye(51,`
                `),F(52,`button`,11),ye(53,`
                  CoreUI components overview
                  `),F(54,`c-badge`,12),ye(55,`Open`),L(),ye(56,`
                `),L(),ye(57,`
                `),F(58,`button`,11),ye(59,`
                  Modal dialog examples
                  `),F(60,`c-badge`,12),ye(61,`Open`),L(),ye(62,`
                `),L(),ye(63,`
                `),F(64,`button`,11),ye(65,`
                  Sidebar navigation customization
                  `),F(66,`c-badge`,12),ye(67,`Open`),L(),ye(68,`
                `),L(),ye(69,`
              `),L(),ye(70,`
            `),L(),ye(71,`
          `),L(),ye(72,`
        `),L(),ye(73,`
      `),L(),ye(74,`
    `),L(),ye(75,`

    `),F(76,`c-card`,2),ye(77,`
      `),F(78,`c-card-header`),ye(79,`
        `),F(80,`strong`),ye(81,`Angular Search Button`),L(),ye(82,` `),F(83,`small`),ye(84,`Custom shortcut`),L(),ye(85,`
      `),L(),ye(86,`
      `),F(87,`c-card-body`),ye(88,`
        `),F(89,`p`,3),ye(90,`
          Configure `),F(91,`code`),ye(92,`shortcut`),L(),ye(93,` to match your command palette or product conventions, and
          customize the `),F(94,`code`),ye(95,`placeholder`),L(),ye(96,` text.
        `),L(),ye(97,`
        `),F(98,`app-docs-example`,13),ye(99,`
          `),F(100,`div`),ye(101,`
            `),F(102,`c-search-button`,14),ue(`trigger`,function(){return i.triggerCount.update(a=>a+1)}),L(),ye(103,`
            `),F(104,`c-alert`,15),ye(105),L(),ye(106,`
          `),L(),ye(107,`
        `),L(),ye(108,`
      `),L(),ye(109,`
    `),L(),ye(110,`

    `),F(111,`c-card`,2),ye(112,`
      `),F(113,`c-card-header`),ye(114,`
        `),F(115,`strong`),ye(116,`Angular Search Button`),L(),ye(117,` `),F(118,`small`),ye(119,`Launch an offcanvas`),L(),ye(120,`
      `),L(),ye(121,`
      `),F(122,`c-card-body`),ye(123,`
        `),F(124,`p`,3),ye(125,`
          `),F(126,`code`),ye(127,`c-search-button`),L(),ye(128,` is a trigger only — pair it with a `),F(129,`code`),ye(130,`c-offcanvas`),L(),ye(131,`
          instead of a modal when you want a docked panel for quick navigation or command results.
        `),L(),ye(132,`
        `),F(133,`app-docs-example`,16),ye(134,`
          `),F(135,`c-search-button`,17),ue(`trigger`,function(){return i.offcanvasVisible.set(!0)}),L(),ye(136,`
          `),F(137,`c-offcanvas`,18),mE(`visibleChange`,function(a){return vL(i.offcanvasVisible,a)||(i.offcanvasVisible=a),a}),ye(138,`
            `),F(139,`c-offcanvas-header`),ye(140,`
              `),F(141,`h5`,19),ye(142,`Search panel`),L(),ye(143,`
              `),F(144,`button`,20),ue(`click`,function(){return i.offcanvasVisible.set(!1)}),L(),ye(145,`
            `),L(),ye(146,`
            `),F(147,`c-offcanvas-body`),ye(148,`
              `),Oe(149,`input`,21),ye(150,`
              `),F(151,`p`,22),ye(152,`Use this space for filters, recent searches, or command shortcuts.`),L(),ye(153,`
            `),L(),ye(154,`
          `),L(),ye(155,`
        `),L(),ye(156,`
      `),L(),ye(157,`
    `),L(),ye(158,`
  `),L(),ye(159,`
`),L()),l&2&&(S(35),gE(`visible`,i.basicVisible),S(70),pE(`
              Triggered `,i.triggerCount(),` `,i.triggerCount()===1?`time`:`times`,` with click
              or shortcut.
            `),S(32),gE(`visible`,i.offcanvasVisible))},dependencies:[Hle,UU,Za,DU,Xa,E,c,gce,oce,rce,ice,ece,xle,Gle,Wle,ale,sce,lce,cce,ace,_x,ele],encapsulation:2})}};export{G as AppSearchButtonComponent};