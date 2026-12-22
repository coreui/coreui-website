import"./chunk-CjX3Lv8E.js";import"./chunk-p8dbOgJW.js";import{t as $}from"./chunk-DcP8Xo-Q.js";import{t as c}from"./chunk-DUx4Jb5t.js";import{Fa as hu,Mt as X2,O as Fr,Oi as Nm,Sn as i1,T as Er,Va as kC,Wi as St,Zi as Vm,io as pw,ko as xm,ni as Am,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-BWQSPUJM.js";var v=class c$1{constructor(){this.collapses=St([!1,!1,!1,!1])}toggleCollapse(s){this.collapses.update(o=>o.map((i,l)=>l===s?!i:i))}static{this.ɵfac=function(o){return new(o||c$1)}}static{this.ɵcmp=Hb({type:c$1,selectors:[[`app-collapses`]],decls:145,vars:5,consts:[[`xs`,`12`],[`href`,`components/collapse`,`title`,`Collapse`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/collapse`],[`cButton`,``,`color`,`primary`,1,`me-1`,3,`click`],[`cCollapse`,``,3,`visible`],[1,`shadow`,`mt-3`],[`ngPreserveWhitespaces`,``],[`cButton`,``,`color`,`primary`,1,`me-1`,`mb-3`,3,`click`],[2,`min-height`,`130px`],[`cCollapse`,``,`horizontal`,``,2,`max-width`,`260px`,3,`visible`],[1,`shadow`],[2,`width`,`260px`],[`href`,`components/collapse#multiple-targets`],[`xs`,`6`],[1,`mt-3`]],template:function(o,i){o&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Collapse`),hu(),kC(12,`
      `),hu(),kC(13,`
      `),cs(14,`c-card-body`),kC(15,`
        `),cs(16,`p`,3),kC(17,`You can use a link or a button component.`),hu(),kC(18,`
        `),cs(19,`app-docs-example`,4),kC(20,`
          `),cs(21,`a`,5),Vm(`click`,function(){return i.toggleCollapse(0)}),kC(22,`Link`),hu(),kC(23,`
          `),cs(24,`button`,5),Vm(`click`,function(){return i.toggleCollapse(0)}),kC(25,`
            Button
          `),hu(),kC(26,`
          `),cs(27,`div`,6),kC(28,`
            `),cs(29,`c-card`,7),kC(30,`
              `),cs(31,`c-card-body`),kC(32,`
                Anim pariatur cliche reprehenderit, enim eiusmod high life
                accusamus terry richardson ad squid. Nihil anim keffiyeh
                helvetica, craft beer labore wes anderson cred nesciunt sapiente
                ea proident.
              `),hu(),kC(33,`
            `),hu(),kC(34,`
          `),hu(),kC(35,`
        `),hu(),kC(36,`
      `),hu(),kC(37,`
    `),hu(),kC(38,`
  `),hu(),kC(39,`
  `),cs(40,`c-col`,0),kC(41,`
    `),cs(42,`c-card`,2),kC(43,`
      `),cs(44,`c-card-header`,8),kC(45,`
        `),cs(46,`strong`),kC(47,`Angular Collapse`),hu(),kC(48,` `),cs(49,`small`),kC(50,`horizontal`),hu(),kC(51,`
      `),hu(),kC(52,`
      `),cs(53,`c-card-body`),kC(54,`
        `),cs(55,`p`,3),kC(56,`
          Add the `),cs(57,`code`),kC(58,`horizontal`),hu(),kC(59,` property to transition the width
          instead of height and set a width on the immediate child element.
        `),hu(),kC(60,`
        `),cs(61,`app-docs-example`,4),kC(62,`
          `),cs(63,`button`,9),Vm(`click`,function(){return i.toggleCollapse(1)}),kC(64,`
            Button
          `),hu(),kC(65,`
          `),cs(66,`div`,10),kC(67,`
            `),cs(68,`div`,11),kC(69,`
              `),cs(70,`c-card`,12),kC(71,`
                `),cs(72,`c-card-body`,13),kC(73,`
                  This is some placeholder content for a horizontal collapse.
                  It's hidden by default and shown when triggered.
                `),hu(),kC(74,`
              `),hu(),kC(75,`
            `),hu(),kC(76,`
          `),hu(),kC(77,`
        `),hu(),kC(78,`
      `),hu(),kC(79,`
    `),hu(),kC(80,`
  `),hu(),kC(81,`
  `),cs(82,`c-col`,0),kC(83,`
    `),cs(84,`c-card`,2),kC(85,`
      `),cs(86,`c-card-header`),kC(87,`
        `),cs(88,`strong`),kC(89,`Angular Collapse`),hu(),kC(90,` `),cs(91,`small`),kC(92,` multi target`),hu(),kC(93,`
      `),hu(),kC(94,`
      `),cs(95,`c-card-body`),kC(96,`
        `),cs(97,`p`,3),kC(98,`
          A `),cs(99,`code`),kC(100,`<c-button>`),hu(),kC(101,` can show and hide multiple elements.
        `),hu(),kC(102,`
        `),cs(103,`app-docs-example`,14),kC(104,`
          `),cs(105,`button`,5),Vm(`click`,function(){return i.toggleCollapse(2)}),kC(106,`
            Toggle first element
          `),hu(),kC(107,`
          `),cs(108,`button`,5),Vm(`click`,function(){return i.toggleCollapse(3)}),kC(109,`
            Toggle second element
          `),hu(),kC(110,`
          `),cs(111,`button`,5),Vm(`click`,function(){return i.toggleCollapse(2),i.toggleCollapse(3)}),kC(112,`
            Toggle both
          `),hu(),kC(113,`
          `),cs(114,`c-row`,10),kC(115,`
            `),cs(116,`c-col`,15),kC(117,`
              `),cs(118,`div`,6),kC(119,`
                `),cs(120,`c-card`,16),kC(121,`
                  `),cs(122,`c-card-body`),kC(123,`
                    Anim pariatur cliche reprehenderit, enim eiusmod high life
                    accusamus terry richardson ad squid. Nihil anim keffiyeh
                    helvetica, craft beer labore wes anderson cred nesciunt
                    sapiente ea proident.
                  `),hu(),kC(124,`
                `),hu(),kC(125,`
              `),hu(),kC(126,`
            `),hu(),kC(127,`
            `),cs(128,`c-col`,15),kC(129,`
              `),cs(130,`div`,6),kC(131,`
                `),cs(132,`c-card`,16),kC(133,`
                  `),cs(134,`c-card-body`),kC(135,`
                    Anim pariatur cliche reprehenderit, enim eiusmod high life
                    accusamus terry richardson ad squid. Nihil anim keffiyeh
                    helvetica, craft beer labore wes anderson cred nesciunt
                    sapiente ea proident.
                  `),hu(),kC(136,`
                `),hu(),kC(137,`
              `),hu(),kC(138,`
            `),hu(),kC(139,`
          `),hu(),kC(140,`
        `),hu(),kC(141,`
      `),hu(),kC(142,`
    `),hu(),kC(143,`
  `),hu(),kC(144,`
`),hu()),o&2&&(pw(27),xm(`visible`,i.collapses()[0]),pw(36),Nm(`aria-expanded`,i.collapses()[1]),pw(5),xm(`visible`,i.collapses()[1]),pw(50),xm(`visible`,i.collapses()[2]),pw(12),xm(`visible`,i.collapses()[3]))},dependencies:[X2,T1,Io,i1,xo,$,Fr,Er,c],encapsulation:2})}};export{v as CollapsesComponent};