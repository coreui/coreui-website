import{t as E}from"./chunk-2PoC-lqV.js";import{t as c}from"./chunk-CChrsQWU.js";import{An as Za,D as E$1,Fi as sce,Ht as Re,J as Ile,Kt as S,Mt as PU,Ni as sE,Nn as Zle,Oi as rE,Ot as P,Rt as Qle,Ut as Rle,a as A,ar as dL,d as Ble,di as oE,dt as Lle,et as Jle,gn as Xle,hn as Xae,m as Ce,mn as Xa,st as Kle,ti as mx,ur as ece,ut as L,vi as pe,wn as Yle,xa as zle,xr as gU,ya as zae}from"./main-PAKA35KK.js";var G=class u{constructor(){this.basicVisible=E$1(!1);this.offcanvasVisible=E$1(!1);this.triggerCount=E$1(0)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=A({type:u,selectors:[[`app-search-button`]],decls:160,vars:4,consts:[[`xs`,`12`],[`href`,`components/search-button`,`title`,`Search Button`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/search-button#basic-example`],[`aria-label`,`Open search dialog`,`aria-controls`,`search-button-basic-example`,3,`trigger`],[`id`,`search-button-basic-example`,`aria-labelledby`,`search-button-basic-example-title`,3,`visibleChange`,`visible`],[`cModalTitle`,``,`id`,`search-button-basic-example-title`,1,`w-100`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search`,`aria-label`,`Search`],[1,`text-body-secondary`,`small`,`mb-2`],[`cListGroup`,``,`flush`,``],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`],[`color`,`secondary`,`shape`,`rounded-pill`],[`href`,`components/search-button#custom-shortcut`],[`placeholder`,`Command palette`,`shortcut`,`meta+i,ctrl+i`,`aria-label`,`Open command palette`,3,`trigger`],[`color`,`info`,1,`mt-3`,`mb-0`],[`href`,`components/search-button#launch-an-offcanvas`],[`shortcut`,`meta+shift+o,ctrl+shift+o`,`aria-label`,`Open search panel`,`aria-controls`,`search-button-offcanvas-example`,3,`trigger`],[`id`,`search-button-offcanvas-example`,`placement`,`end`,3,`visibleChange`,`visible`],[`cOffcanvasTitle`,``],[`cButtonClose`,``,1,`text-reset`,3,`click`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search...`,`aria-label`,`Search in panel`,1,`mb-3`],[1,`mb-0`]],template:function(l,i){l&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Search Button`),L(),Ce(12,` `),P(13,`small`),Ce(14,`Basic example`),L(),Ce(15,`
      `),L(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          Use `),P(21,`code`),Ce(22,`c-search-button`),L(),Ce(23,` as the entry point for a controlled search dialog. Listen
          for `),P(24,`code`),Ce(25,`(trigger)`),L(),Ce(26,` \u2014 emitted on click or on the keyboard shortcut \u2014 to open a
          `),P(27,`code`),Ce(28,`c-modal`),L(),Ce(29,` you own.
        `),L(),Ce(30,`
        `),P(31,`app-docs-example`,4),Ce(32,`
          `),P(33,`c-search-button`,5),pe(`trigger`,function(){return i.basicVisible.set(!0)}),L(),Ce(34,`
          `),P(35,`c-modal`,6),sE(`visibleChange`,function(a){return dL(i.basicVisible,a)||(i.basicVisible=a),a}),Ce(36,`
            `),P(37,`c-modal-header`),Ce(38,`
              `),P(39,`h5`,7),Ce(40,`
                `),Re(41,`input`,8),Ce(42,`
              `),L(),Ce(43,`
            `),L(),Ce(44,`
            `),P(45,`c-modal-body`),Ce(46,`
              `),P(47,`p`,9),Ce(48,`Recent searches`),L(),Ce(49,`
              `),P(50,`div`,10),Ce(51,`
                `),P(52,`button`,11),Ce(53,`
                  CoreUI components overview
                  `),P(54,`c-badge`,12),Ce(55,`Open`),L(),Ce(56,`
                `),L(),Ce(57,`
                `),P(58,`button`,11),Ce(59,`
                  Modal dialog examples
                  `),P(60,`c-badge`,12),Ce(61,`Open`),L(),Ce(62,`
                `),L(),Ce(63,`
                `),P(64,`button`,11),Ce(65,`
                  Sidebar navigation customization
                  `),P(66,`c-badge`,12),Ce(67,`Open`),L(),Ce(68,`
                `),L(),Ce(69,`
              `),L(),Ce(70,`
            `),L(),Ce(71,`
          `),L(),Ce(72,`
        `),L(),Ce(73,`
      `),L(),Ce(74,`
    `),L(),Ce(75,`

    `),P(76,`c-card`,2),Ce(77,`
      `),P(78,`c-card-header`),Ce(79,`
        `),P(80,`strong`),Ce(81,`Angular Search Button`),L(),Ce(82,` `),P(83,`small`),Ce(84,`Custom shortcut`),L(),Ce(85,`
      `),L(),Ce(86,`
      `),P(87,`c-card-body`),Ce(88,`
        `),P(89,`p`,3),Ce(90,`
          Configure `),P(91,`code`),Ce(92,`shortcut`),L(),Ce(93,` to match your command palette or product conventions, and
          customize the `),P(94,`code`),Ce(95,`placeholder`),L(),Ce(96,` text.
        `),L(),Ce(97,`
        `),P(98,`app-docs-example`,13),Ce(99,`
          `),P(100,`div`),Ce(101,`
            `),P(102,`c-search-button`,14),pe(`trigger`,function(){return i.triggerCount.update(a=>a+1)}),L(),Ce(103,`
            `),P(104,`c-alert`,15),Ce(105),L(),Ce(106,`
          `),L(),Ce(107,`
        `),L(),Ce(108,`
      `),L(),Ce(109,`
    `),L(),Ce(110,`

    `),P(111,`c-card`,2),Ce(112,`
      `),P(113,`c-card-header`),Ce(114,`
        `),P(115,`strong`),Ce(116,`Angular Search Button`),L(),Ce(117,` `),P(118,`small`),Ce(119,`Launch an offcanvas`),L(),Ce(120,`
      `),L(),Ce(121,`
      `),P(122,`c-card-body`),Ce(123,`
        `),P(124,`p`,3),Ce(125,`
          `),P(126,`code`),Ce(127,`c-search-button`),L(),Ce(128,` is a trigger only — pair it with a `),P(129,`code`),Ce(130,`c-offcanvas`),L(),Ce(131,`
          instead of a modal when you want a docked panel for quick navigation or command results.
        `),L(),Ce(132,`
        `),P(133,`app-docs-example`,16),Ce(134,`
          `),P(135,`c-search-button`,17),pe(`trigger`,function(){return i.offcanvasVisible.set(!0)}),L(),Ce(136,`
          `),P(137,`c-offcanvas`,18),sE(`visibleChange`,function(a){return dL(i.offcanvasVisible,a)||(i.offcanvasVisible=a),a}),Ce(138,`
            `),P(139,`c-offcanvas-header`),Ce(140,`
              `),P(141,`h5`,19),Ce(142,`Search panel`),L(),Ce(143,`
              `),P(144,`button`,20),pe(`click`,function(){return i.offcanvasVisible.set(!1)}),L(),Ce(145,`
            `),L(),Ce(146,`
            `),P(147,`c-offcanvas-body`),Ce(148,`
              `),Re(149,`input`,21),Ce(150,`
              `),P(151,`p`,22),Ce(152,`Use this space for filters, recent searches, or command shortcuts.`),L(),Ce(153,`
            `),L(),Ce(154,`
          `),L(),Ce(155,`
        `),L(),Ce(156,`
      `),L(),Ce(157,`
    `),L(),Ce(158,`
  `),L(),Ce(159,`
`),L()),l&2&&(S(35),oE(`visible`,i.basicVisible),S(70),rE(`
              Triggered `,i.triggerCount(),` `,i.triggerCount()===1?`time`:`times`,` with click
              or shortcut.
            `),S(32),oE(`visible`,i.offcanvasVisible))},dependencies:[Rle,PU,Za,gU,Xa,E,c,sce,Qle,Kle,Yle,zle,Ile,Lle,Ble,Xae,Zle,Jle,ece,Xle,mx,zae],encapsulation:2})}};export{G as AppSearchButtonComponent};