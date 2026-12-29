import"./chunk-G1rHSxJN.js";import"./chunk-DzDlE0ms.js";import{t as $}from"./chunk-DdXcviSy.js";import{t as c}from"./chunk-CqMHfReQ.js";import{$n as tV,Bi as St,Ha as ly,L as Io,La as kC,Mt as Y2,P as I1,Pa as jC,Pn as mV,Qn as t1,Qr as Am,_a as cs,_t as TV,ar as vV,bo as uy,eo as pw,g as CV,gn as gV,hi as Hb,hn as g2,hr as xo,ja as hu,ln as ed,pn as fV,qi as Vm,qt as bV,sn as eV,sr as vy,tn as dV,ua as ay,vr as y2,yn as hV}from"./main-AYCDXBUP.js";var G=class u{constructor(){this.basicVisible=St(!1);this.offcanvasVisible=St(!1);this.triggerCount=St(0)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=Hb({type:u,selectors:[[`app-search-button`]],decls:160,vars:4,consts:[[`xs`,`12`],[`href`,`components/search-button`,`title`,`Search Button`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/search-button#basic-example`],[`aria-label`,`Open search dialog`,`aria-controls`,`search-button-basic-example`,3,`trigger`],[`id`,`search-button-basic-example`,`aria-labelledby`,`search-button-basic-example-title`,3,`visibleChange`,`visible`],[`cModalTitle`,``,`id`,`search-button-basic-example-title`,1,`w-100`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search`,`aria-label`,`Search`],[1,`text-body-secondary`,`small`,`mb-2`],[`cListGroup`,``,`flush`,``],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`],[`color`,`secondary`,`shape`,`rounded-pill`],[`href`,`components/search-button#custom-shortcut`],[`placeholder`,`Command palette`,`shortcut`,`meta+i,ctrl+i`,`aria-label`,`Open command palette`,3,`trigger`],[`color`,`info`,1,`mt-3`,`mb-0`],[`href`,`components/search-button#launch-an-offcanvas`],[`shortcut`,`meta+shift+o,ctrl+shift+o`,`aria-label`,`Open search panel`,`aria-controls`,`search-button-offcanvas-example`,3,`trigger`],[`aria-labelledby`,`search-button-offcanvas-example-title`,`id`,`search-button-offcanvas-example`,`placement`,`end`,3,`visibleChange`,`visible`],[`cOffcanvasTitle`,``,`id`,`search-button-offcanvas-example-title`],[`cButtonClose`,``,1,`text-reset`,3,`click`],[`cFormControl`,``,`type`,`search`,`placeholder`,`Search...`,`aria-label`,`Search in panel`,1,`mb-3`],[1,`mb-0`]],template:function(l,i){l&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Search Button`),hu(),kC(12,` `),cs(13,`small`),kC(14,`Basic example`),hu(),kC(15,`
      `),hu(),kC(16,`
      `),cs(17,`c-card-body`),kC(18,`
        `),cs(19,`p`,3),kC(20,`
          Use `),cs(21,`code`),kC(22,`c-search-button`),hu(),kC(23,` as the entry point for a controlled search dialog. Listen
          for `),cs(24,`code`),kC(25,`(trigger)`),hu(),kC(26,` \u2014 emitted on click or on the keyboard shortcut \u2014 to open a
          `),cs(27,`code`),kC(28,`c-modal`),hu(),kC(29,` you own.
        `),hu(),kC(30,`
        `),cs(31,`app-docs-example`,4),kC(32,`
          `),cs(33,`c-search-button`,5),Vm(`trigger`,function(){return i.basicVisible.set(!0)}),hu(),kC(34,`
          `),cs(35,`c-modal`,6),uy(`visibleChange`,function(a){return jC(i.basicVisible,a)||(i.basicVisible=a),a}),kC(36,`
            `),cs(37,`c-modal-header`),kC(38,`
              `),cs(39,`h5`,7),kC(40,`
                `),Am(41,`input`,8),kC(42,`
              `),hu(),kC(43,`
            `),hu(),kC(44,`
            `),cs(45,`c-modal-body`),kC(46,`
              `),cs(47,`p`,9),kC(48,`Recent searches`),hu(),kC(49,`
              `),cs(50,`div`,10),kC(51,`
                `),cs(52,`button`,11),kC(53,`
                  CoreUI components overview
                  `),cs(54,`c-badge`,12),kC(55,`Open`),hu(),kC(56,`
                `),hu(),kC(57,`
                `),cs(58,`button`,11),kC(59,`
                  Modal dialog examples
                  `),cs(60,`c-badge`,12),kC(61,`Open`),hu(),kC(62,`
                `),hu(),kC(63,`
                `),cs(64,`button`,11),kC(65,`
                  Sidebar navigation customization
                  `),cs(66,`c-badge`,12),kC(67,`Open`),hu(),kC(68,`
                `),hu(),kC(69,`
              `),hu(),kC(70,`
            `),hu(),kC(71,`
          `),hu(),kC(72,`
        `),hu(),kC(73,`
      `),hu(),kC(74,`
    `),hu(),kC(75,`

    `),cs(76,`c-card`,2),kC(77,`
      `),cs(78,`c-card-header`),kC(79,`
        `),cs(80,`strong`),kC(81,`Angular Search Button`),hu(),kC(82,` `),cs(83,`small`),kC(84,`Custom shortcut`),hu(),kC(85,`
      `),hu(),kC(86,`
      `),cs(87,`c-card-body`),kC(88,`
        `),cs(89,`p`,3),kC(90,`
          Configure `),cs(91,`code`),kC(92,`shortcut`),hu(),kC(93,` to match your command palette or product conventions, and
          customize the `),cs(94,`code`),kC(95,`placeholder`),hu(),kC(96,` text.
        `),hu(),kC(97,`
        `),cs(98,`app-docs-example`,13),kC(99,`
          `),cs(100,`div`),kC(101,`
            `),cs(102,`c-search-button`,14),Vm(`trigger`,function(){return i.triggerCount.update(a=>a+1)}),hu(),kC(103,`
            `),cs(104,`c-alert`,15),kC(105),hu(),kC(106,`
          `),hu(),kC(107,`
        `),hu(),kC(108,`
      `),hu(),kC(109,`
    `),hu(),kC(110,`

    `),cs(111,`c-card`,2),kC(112,`
      `),cs(113,`c-card-header`),kC(114,`
        `),cs(115,`strong`),kC(116,`Angular Search Button`),hu(),kC(117,` `),cs(118,`small`),kC(119,`Launch an offcanvas`),hu(),kC(120,`
      `),hu(),kC(121,`
      `),cs(122,`c-card-body`),kC(123,`
        `),cs(124,`p`,3),kC(125,`
          `),cs(126,`code`),kC(127,`c-search-button`),hu(),kC(128,` is a trigger only — pair it with a `),cs(129,`code`),kC(130,`c-offcanvas`),hu(),kC(131,`
          instead of a modal when you want a docked panel for quick navigation or command results.
        `),hu(),kC(132,`
        `),cs(133,`app-docs-example`,16),kC(134,`
          `),cs(135,`c-search-button`,17),Vm(`trigger`,function(){return i.offcanvasVisible.set(!0)}),hu(),kC(136,`
          `),cs(137,`c-offcanvas`,18),uy(`visibleChange`,function(a){return jC(i.offcanvasVisible,a)||(i.offcanvasVisible=a),a}),kC(138,`
            `),cs(139,`c-offcanvas-header`),kC(140,`
              `),cs(141,`h5`,19),kC(142,`Search panel`),hu(),kC(143,`
              `),cs(144,`button`,20),Vm(`click`,function(){return i.offcanvasVisible.set(!1)}),hu(),kC(145,`
            `),hu(),kC(146,`
            `),cs(147,`c-offcanvas-body`),kC(148,`
              `),Am(149,`input`,21),kC(150,`
              `),cs(151,`p`,22),kC(152,`Use this space for filters, recent searches, or command shortcuts.`),hu(),kC(153,`
            `),hu(),kC(154,`
          `),hu(),kC(155,`
        `),hu(),kC(156,`
      `),hu(),kC(157,`
    `),hu(),kC(158,`
  `),hu(),kC(159,`
`),hu()),l&2&&(pw(35),ly(`visible`,i.basicVisible),pw(70),ay(`
              Triggered `,i.triggerCount(),` `,i.triggerCount()===1?`time`:`times`,` with click
              or shortcut.
            `),pw(32),ly(`visible`,i.offcanvasVisible))},dependencies:[Y2,I1,Io,t1,xo,$,c,TV,hV,mV,gV,dV,ed,eV,tV,y2,fV,bV,CV,vV,vy,g2],encapsulation:2})}};export{G as AppSearchButtonComponent};