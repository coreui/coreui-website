import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{$i as vle,$n as dE,Bt as Rle,Cn as Za,E as Ele,Fi as tce,Hi as uE,L as Gle,Lr as kU,Ot as P,Ui as uL,Ur as lE,Yn as ce,a as A,an as Wae,ba as zle,bn as Yle,dn as Xa,en as Vae,h as Ce,ha as yx,i as $le,l as B,na as w,nn as Vle,on as Wle,ot as Kle,vi as pU,w as E$1,wi as qle,wt as Ole,zt as Re}from"./main-ZNGSRLVT.js";var G=class u{constructor(){this.basicVisible=E$1(!1);this.offcanvasVisible=E$1(!1);this.triggerCount=E$1(0)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=A({type:u,selectors:[[`app-search-button`]],decls:160,vars:4,consts:[[`xs`,`12`],[`href`,`components/search-button`,`title`,`Search Button`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/search-button#basic-example`],[`aria-label`,`Open search dialog`,`aria-controls`,`search-button-basic-example`,3,`trigger`],[`id`,`search-button-basic-example`,`aria-labelledby`,`search-button-basic-example-title`,3,`visibleChange`,`visible`],[`cModalTitle`,``,`id`,`search-button-basic-example-title`,1,`w-100`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search`,`aria-label`,`Search`],[1,`text-body-secondary`,`small`,`mb-2`],[`cListGroup`,``,`flush`,``],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`],[`color`,`secondary`,`shape`,`rounded-pill`],[`href`,`components/search-button#custom-shortcut`],[`placeholder`,`Command palette`,`shortcut`,`meta+i,ctrl+i`,`aria-label`,`Open command palette`,3,`trigger`],[`color`,`info`,1,`mt-3`,`mb-0`],[`href`,`components/search-button#launch-an-offcanvas`],[`shortcut`,`meta+shift+o,ctrl+shift+o`,`aria-label`,`Open search panel`,`aria-controls`,`search-button-offcanvas-example`,3,`trigger`],[`id`,`search-button-offcanvas-example`,`placement`,`end`,3,`visibleChange`,`visible`],[`cOffcanvasTitle`,``],[`cButtonClose`,``,1,`text-reset`,3,`click`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search...`,`aria-label`,`Search in panel`,1,`mb-3`],[1,`mb-0`]],template:function(l,i){l&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Search Button`),B(),Ce(12,` `),P(13,`small`),Ce(14,`Basic example`),B(),Ce(15,`
      `),B(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          Use `),P(21,`code`),Ce(22,`c-search-button`),B(),Ce(23,` as the entry point for a controlled search dialog. Listen
          for `),P(24,`code`),Ce(25,`(trigger)`),B(),Ce(26,` \u2014 emitted on click or on the keyboard shortcut \u2014 to open a
          `),P(27,`code`),Ce(28,`c-modal`),B(),Ce(29,` you own.
        `),B(),Ce(30,`
        `),P(31,`app-docs-example`,4),Ce(32,`
          `),P(33,`c-search-button`,5),ce(`trigger`,function(){return i.basicVisible.set(!0)}),B(),Ce(34,`
          `),P(35,`c-modal`,6),dE(`visibleChange`,function(a){return uL(i.basicVisible,a)||(i.basicVisible=a),a}),Ce(36,`
            `),P(37,`c-modal-header`),Ce(38,`
              `),P(39,`h5`,7),Ce(40,`
                `),Re(41,`input`,8),Ce(42,`
              `),B(),Ce(43,`
            `),B(),Ce(44,`
            `),P(45,`c-modal-body`),Ce(46,`
              `),P(47,`p`,9),Ce(48,`Recent searches`),B(),Ce(49,`
              `),P(50,`div`,10),Ce(51,`
                `),P(52,`button`,11),Ce(53,`
                  CoreUI components overview
                  `),P(54,`c-badge`,12),Ce(55,`Open`),B(),Ce(56,`
                `),B(),Ce(57,`
                `),P(58,`button`,11),Ce(59,`
                  Modal dialog examples
                  `),P(60,`c-badge`,12),Ce(61,`Open`),B(),Ce(62,`
                `),B(),Ce(63,`
                `),P(64,`button`,11),Ce(65,`
                  Sidebar navigation customization
                  `),P(66,`c-badge`,12),Ce(67,`Open`),B(),Ce(68,`
                `),B(),Ce(69,`
              `),B(),Ce(70,`
            `),B(),Ce(71,`
          `),B(),Ce(72,`
        `),B(),Ce(73,`
      `),B(),Ce(74,`
    `),B(),Ce(75,`

    `),P(76,`c-card`,2),Ce(77,`
      `),P(78,`c-card-header`),Ce(79,`
        `),P(80,`strong`),Ce(81,`Angular Search Button`),B(),Ce(82,` `),P(83,`small`),Ce(84,`Custom shortcut`),B(),Ce(85,`
      `),B(),Ce(86,`
      `),P(87,`c-card-body`),Ce(88,`
        `),P(89,`p`,3),Ce(90,`
          Configure `),P(91,`code`),Ce(92,`shortcut`),B(),Ce(93,` to match your command palette or product conventions, and
          customize the `),P(94,`code`),Ce(95,`placeholder`),B(),Ce(96,` text.
        `),B(),Ce(97,`
        `),P(98,`app-docs-example`,13),Ce(99,`
          `),P(100,`div`),Ce(101,`
            `),P(102,`c-search-button`,14),ce(`trigger`,function(){return i.triggerCount.update(a=>a+1)}),B(),Ce(103,`
            `),P(104,`c-alert`,15),Ce(105),B(),Ce(106,`
          `),B(),Ce(107,`
        `),B(),Ce(108,`
      `),B(),Ce(109,`
    `),B(),Ce(110,`

    `),P(111,`c-card`,2),Ce(112,`
      `),P(113,`c-card-header`),Ce(114,`
        `),P(115,`strong`),Ce(116,`Angular Search Button`),B(),Ce(117,` `),P(118,`small`),Ce(119,`Launch an offcanvas`),B(),Ce(120,`
      `),B(),Ce(121,`
      `),P(122,`c-card-body`),Ce(123,`
        `),P(124,`p`,3),Ce(125,`
          `),P(126,`code`),Ce(127,`c-search-button`),B(),Ce(128,` is a trigger only — pair it with a `),P(129,`code`),Ce(130,`c-offcanvas`),B(),Ce(131,`
          instead of a modal when you want a docked panel for quick navigation or command results.
        `),B(),Ce(132,`
        `),P(133,`app-docs-example`,16),Ce(134,`
          `),P(135,`c-search-button`,17),ce(`trigger`,function(){return i.offcanvasVisible.set(!0)}),B(),Ce(136,`
          `),P(137,`c-offcanvas`,18),dE(`visibleChange`,function(a){return uL(i.offcanvasVisible,a)||(i.offcanvasVisible=a),a}),Ce(138,`
            `),P(139,`c-offcanvas-header`),Ce(140,`
              `),P(141,`h5`,19),Ce(142,`Search panel`),B(),Ce(143,`
              `),P(144,`button`,20),ce(`click`,function(){return i.offcanvasVisible.set(!1)}),B(),Ce(145,`
            `),B(),Ce(146,`
            `),P(147,`c-offcanvas-body`),Ce(148,`
              `),Re(149,`input`,21),Ce(150,`
              `),P(151,`p`,22),Ce(152,`Use this space for filters, recent searches, or command shortcuts.`),B(),Ce(153,`
            `),B(),Ce(154,`
          `),B(),Ce(155,`
        `),B(),Ce(156,`
      `),B(),Ce(157,`
    `),B(),Ce(158,`
  `),B(),Ce(159,`
`),B()),l&2&&(w(35),uE(`visible`,i.basicVisible),w(70),lE(`
              Triggered `,i.triggerCount(),` `,i.triggerCount()===1?`time`:`times`,` with click
              or shortcut.
            `),w(32),uE(`visible`,i.offcanvasVisible))},dependencies:[Ele,kU,Za,pU,Xa,E,c,tce,zle,$le,qle,Vle,vle,Rle,Ole,Wae,Gle,Kle,Yle,Wle,yx,Vae],encapsulation:2})}};export{G as AppSearchButtonComponent};