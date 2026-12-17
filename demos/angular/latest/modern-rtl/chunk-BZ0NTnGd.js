import"./chunk-CTb7Nlz1.js";import"./chunk-DQNnDvuy.js";import{t as $}from"./chunk-CiMGT2Zq.js";import{t as c}from"./chunk-CJmHgwjQ.js";import{Ai as Mm,C as Er,D as Fr,Eo as xC,F as I1,Ia as hu,Mi as Nm,Pi as Nt,Ri as Pb,Ya as lw,bt as U2,ci as Cm,ir as t1,qa as ls,vr as xo,z as Io,zi as Pm}from"./main-3WCCSBT3.js";var v=class c$1{constructor(){this.collapses=Nt([!1,!1,!1,!1])}toggleCollapse(s){this.collapses.update(o=>o.map((i,l)=>l===s?!i:i))}static{this.ɵfac=function(o){return new(o||c$1)}}static{this.ɵcmp=Pb({type:c$1,selectors:[[`app-collapses`]],decls:145,vars:5,consts:[[`xs`,`12`],[`href`,`components/collapse`,`title`,`Collapse`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/collapse`],[`cButton`,``,`color`,`primary`,1,`me-1`,3,`click`],[`cCollapse`,``,3,`visible`],[1,`shadow`,`mt-3`],[`ngPreserveWhitespaces`,``],[`cButton`,``,`color`,`primary`,1,`me-1`,`mb-3`,3,`click`],[2,`min-height`,`130px`],[`cCollapse`,``,`horizontal`,``,2,`max-width`,`260px`,3,`visible`],[1,`shadow`],[2,`width`,`260px`],[`href`,`components/collapse#multiple-targets`],[`xs`,`6`],[1,`mt-3`]],template:function(o,i){o&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Collapse`),hu(),xC(12,`
      `),hu(),xC(13,`
      `),ls(14,`c-card-body`),xC(15,`
        `),ls(16,`p`,3),xC(17,`You can use a link or a button component.`),hu(),xC(18,`
        `),ls(19,`app-docs-example`,4),xC(20,`
          `),ls(21,`a`,5),Pm(`click`,function(){return i.toggleCollapse(0)}),xC(22,`Link`),hu(),xC(23,`
          `),ls(24,`button`,5),Pm(`click`,function(){return i.toggleCollapse(0)}),xC(25,`
            Button
          `),hu(),xC(26,`
          `),ls(27,`div`,6),xC(28,`
            `),ls(29,`c-card`,7),xC(30,`
              `),ls(31,`c-card-body`),xC(32,`
                Anim pariatur cliche reprehenderit, enim eiusmod high life
                accusamus terry richardson ad squid. Nihil anim keffiyeh
                helvetica, craft beer labore wes anderson cred nesciunt sapiente
                ea proident.
              `),hu(),xC(33,`
            `),hu(),xC(34,`
          `),hu(),xC(35,`
        `),hu(),xC(36,`
      `),hu(),xC(37,`
    `),hu(),xC(38,`
  `),hu(),xC(39,`
  `),ls(40,`c-col`,0),xC(41,`
    `),ls(42,`c-card`,2),xC(43,`
      `),ls(44,`c-card-header`,8),xC(45,`
        `),ls(46,`strong`),xC(47,`Angular Collapse`),hu(),xC(48,` `),ls(49,`small`),xC(50,`horizontal`),hu(),xC(51,`
      `),hu(),xC(52,`
      `),ls(53,`c-card-body`),xC(54,`
        `),ls(55,`p`,3),xC(56,`
          Add the `),ls(57,`code`),xC(58,`horizontal`),hu(),xC(59,` property to transition the width
          instead of height and set a width on the immediate child element.
        `),hu(),xC(60,`
        `),ls(61,`app-docs-example`,4),xC(62,`
          `),ls(63,`button`,9),Pm(`click`,function(){return i.toggleCollapse(1)}),xC(64,`
            Button
          `),hu(),xC(65,`
          `),ls(66,`div`,10),xC(67,`
            `),ls(68,`div`,11),xC(69,`
              `),ls(70,`c-card`,12),xC(71,`
                `),ls(72,`c-card-body`,13),xC(73,`
                  This is some placeholder content for a horizontal collapse.
                  It's hidden by default and shown when triggered.
                `),hu(),xC(74,`
              `),hu(),xC(75,`
            `),hu(),xC(76,`
          `),hu(),xC(77,`
        `),hu(),xC(78,`
      `),hu(),xC(79,`
    `),hu(),xC(80,`
  `),hu(),xC(81,`
  `),ls(82,`c-col`,0),xC(83,`
    `),ls(84,`c-card`,2),xC(85,`
      `),ls(86,`c-card-header`),xC(87,`
        `),ls(88,`strong`),xC(89,`Angular Collapse`),hu(),xC(90,` `),ls(91,`small`),xC(92,` multi target`),hu(),xC(93,`
      `),hu(),xC(94,`
      `),ls(95,`c-card-body`),xC(96,`
        `),ls(97,`p`,3),xC(98,`
          A `),ls(99,`code`),xC(100,`<c-button>`),hu(),xC(101,` can show and hide multiple elements.
        `),hu(),xC(102,`
        `),ls(103,`app-docs-example`,14),xC(104,`
          `),ls(105,`button`,5),Pm(`click`,function(){return i.toggleCollapse(2)}),xC(106,`
            Toggle first element
          `),hu(),xC(107,`
          `),ls(108,`button`,5),Pm(`click`,function(){return i.toggleCollapse(3)}),xC(109,`
            Toggle second element
          `),hu(),xC(110,`
          `),ls(111,`button`,5),Pm(`click`,function(){return i.toggleCollapse(2),i.toggleCollapse(3)}),xC(112,`
            Toggle both
          `),hu(),xC(113,`
          `),ls(114,`c-row`,10),xC(115,`
            `),ls(116,`c-col`,15),xC(117,`
              `),ls(118,`div`,6),xC(119,`
                `),ls(120,`c-card`,16),xC(121,`
                  `),ls(122,`c-card-body`),xC(123,`
                    Anim pariatur cliche reprehenderit, enim eiusmod high life
                    accusamus terry richardson ad squid. Nihil anim keffiyeh
                    helvetica, craft beer labore wes anderson cred nesciunt
                    sapiente ea proident.
                  `),hu(),xC(124,`
                `),hu(),xC(125,`
              `),hu(),xC(126,`
            `),hu(),xC(127,`
            `),ls(128,`c-col`,15),xC(129,`
              `),ls(130,`div`,6),xC(131,`
                `),ls(132,`c-card`,16),xC(133,`
                  `),ls(134,`c-card-body`),xC(135,`
                    Anim pariatur cliche reprehenderit, enim eiusmod high life
                    accusamus terry richardson ad squid. Nihil anim keffiyeh
                    helvetica, craft beer labore wes anderson cred nesciunt
                    sapiente ea proident.
                  `),hu(),xC(136,`
                `),hu(),xC(137,`
              `),hu(),xC(138,`
            `),hu(),xC(139,`
          `),hu(),xC(140,`
        `),hu(),xC(141,`
      `),hu(),xC(142,`
    `),hu(),xC(143,`
  `),hu(),xC(144,`
`),hu()),o&2&&(lw(27),Mm(`visible`,i.collapses()[0]),lw(36),Cm(`aria-expanded`,i.collapses()[1]),lw(5),Mm(`visible`,i.collapses()[1]),lw(50),Mm(`visible`,i.collapses()[2]),lw(12),Mm(`visible`,i.collapses()[3]))},dependencies:[U2,I1,Io,t1,xo,$,Fr,Er,c],encapsulation:2})}};export{v as CollapsesComponent};