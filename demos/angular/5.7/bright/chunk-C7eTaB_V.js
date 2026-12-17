import"./chunk-oNsce7t3.js";import"./chunk-Cm0HF-5L.js";import{t as $}from"./chunk-7uzerMpk.js";import{t as c}from"./chunk-DKIZhRzl.js";import{$i as VT,Eo as xC,F as I1,Fn as lc,Ia as hu,La as iC,Mi as Nm,Mt as Xu,Oa as ff,Pi as Nt,Ri as Pb,Ti as KT,Ya as lw,bt as U2,hn as g2,ir as t1,qa as ls,qi as Tf,ri as BT,si as Cf,so as pf,ua as YT,vr as xo,z as Io,zi as Pm}from"./main-BFGLZCUJ.js";function B(a,r){if(a&1){let i=YT();xC(0,`
              `),ls(1,`c-chip`,36),Pm(`remove`,function(){ff(i);let c=KT(),o=iC(235);return pf(c.remove(`removable`,o))}),xC(2,`Removable`),hu(),xC(3,`
            `)}}function L(a,r){if(a&1){let i=YT();xC(0,`
              `),ls(1,`c-chip`,37),Pm(`remove`,function(){ff(i);let c=KT(),o=iC(247);return pf(c.remove(`team-alpha`,o))}),xC(2,`Team Alpha`),hu(),xC(3,`
            `)}}var I=class a{constructor(){this.removed=Nt([])}remove(r,i){i.focus(),this.removed.update(l=>[...l,r])}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=Pb({type:a,selectors:[[`app-chip`]],decls:258,vars:2,consts:[[`selectedChip`,``],[`priorityChip`,``],[`xs`,`12`],[`href`,`components/chip`,`title`,`Chip`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip#basic-chips`],[1,`d-flex`,`flex-wrap`,`gap-2`],[`href`,`components/chip#outline-chips`],[`variant`,`outline`],[`href`,`components/chip#chips-with-icons`],[1,`chip-icon`],[`cIcon`,``,`name`,`cilUser`],[`cIcon`,``,`name`,`cilList`],[`href`,`components/chip#chips-with-avatars`],[`src`,`./assets/images/avatars/1.jpg`,`width`,`16`,`height`,`16`,`alt`,``,1,`chip-img`],[`src`,`./assets/images/avatars/4.jpg`,`width`,`16`,`height`,`16`,`alt`,``,1,`chip-img`],[`color`,`primary`,`textColor`,`white`,`aria-hidden`,`true`],[`color`,`success`,`textColor`,`white`,`aria-hidden`,`true`],[`href`,`components/chip#variants`],[1,`d-flex`,`flex-wrap`,`gap-2`,`mb-3`],[`color`,`primary`,`clickable`,``],[`color`,`primary`,`active`,``],[`color`,`success`,`clickable`,``],[`color`,`success`,`active`,``],[`color`,`warning`,`clickable`,``],[`color`,`danger`,`active`,``],[`size`,`sm`],[`size`,`lg`],[`variant`,`outline`,`color`,`primary`,`clickable`,``],[`href`,`components/chip#interactive-chips`],[`selectable`,``],[`selectable`,``,`selected`,``],[`disabled`,``],[`variant`,`outline`,`color`,`info`,`selectable`,``],[`variant`,`outline`,`color`,`success`,`selectable`,``,`selected`,``],[`removable`,``,3,`remove`],[`size`,`lg`,`removable`,``,3,`remove`]],template:function(i,l){i&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,2),xC(3,`
    `),Nm(4,`app-docs-components`,3),xC(5,`
    `),ls(6,`c-card`,4),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Chip`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Basic and outline`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,5),xC(20,`
          Chips are compact UI elements for labels, filters, and quick selections. Use the
          `),ls(21,`code`),xC(22,`c-chip`),hu(),xC(23,` component with optional `),ls(24,`code`),xC(25,`variant`),hu(),xC(26,` input.
        `),hu(),xC(27,`
        `),ls(28,`app-docs-example`,6),xC(29,`
          `),ls(30,`div`,7),xC(31,`
            `),ls(32,`c-chip`),xC(33,`Basic chip`),hu(),xC(34,`
            `),ls(35,`c-chip`),xC(36,`Frontend`),hu(),xC(37,`
            `),ls(38,`c-chip`),xC(39,`Design system`),hu(),xC(40,`
            `),ls(41,`c-chip`),xC(42,`Documentation`),hu(),xC(43,`
          `),hu(),xC(44,`
        `),hu(),xC(45,`
        `),ls(46,`p`,5),xC(47,`
          Add `),ls(48,`code`),xC(49,`variant="outline"`),hu(),xC(50,` to create a lighter, bordered appearance.
        `),hu(),xC(51,`
        `),ls(52,`app-docs-example`,8),xC(53,`
          `),ls(54,`div`,7),xC(55,`
            `),ls(56,`c-chip`,9),xC(57,`Outline chip`),hu(),xC(58,`
            `),ls(59,`c-chip`,9),xC(60,`Product`),hu(),xC(61,`
            `),ls(62,`c-chip`,9),xC(63,`Marketing`),hu(),xC(64,`
            `),ls(65,`c-chip`,9),xC(66,`Analytics`),hu(),xC(67,`
          `),hu(),xC(68,`
        `),hu(),xC(69,`
      `),hu(),xC(70,`
    `),hu(),xC(71,`

    `),ls(72,`c-card`,4),xC(73,`
      `),ls(74,`c-card-header`),xC(75,`
        `),ls(76,`strong`),xC(77,`Angular Chip`),hu(),xC(78,` `),ls(79,`small`),xC(80,`With icons and avatars`),hu(),xC(81,`
      `),hu(),xC(82,`
      `),ls(83,`c-card-body`),xC(84,`
        `),ls(85,`p`,5),xC(86,`
          Chips can include icons, user avatars, or avatar components to make tags easier to scan.
        `),hu(),xC(87,`
        `),ls(88,`app-docs-example`,10),xC(89,`
          `),ls(90,`div`,7),xC(91,`
            `),ls(92,`c-chip`),xC(93,`
              `),ls(94,`span`,11),Tf(),Nm(95,`svg`,12),hu(),xC(96,`
              Team member
            `),hu(),xC(97,`
            `),Cf(),ls(98,`c-chip`),xC(99,`
              `),ls(100,`span`,11),Tf(),Nm(101,`svg`,13),hu(),xC(102,`
              Backlog item
            `),hu(),xC(103,`
          `),hu(),xC(104,`
        `),hu(),xC(105,`
        `),Cf(),ls(106,`app-docs-example`,14),xC(107,`
          `),ls(108,`div`,7),xC(109,`
            `),ls(110,`c-chip`),xC(111,`
              `),Nm(112,`img`,15),xC(113,`
              Olivia Martin
            `),hu(),xC(114,`
            `),ls(115,`c-chip`),xC(116,`
              `),Nm(117,`img`,16),xC(118,`
              Ethan Carter
            `),hu(),xC(119,`
            `),ls(120,`c-chip`),xC(121,`
              `),ls(122,`c-avatar`,17),xC(123,`A`),hu(),xC(124,`
              Account manager
            `),hu(),xC(125,`
            `),ls(126,`c-chip`),xC(127,`
              `),ls(128,`c-avatar`,18),xC(129,`Q`),hu(),xC(130,`
              QA owner
            `),hu(),xC(131,`
          `),hu(),xC(132,`
        `),hu(),xC(133,`
      `),hu(),xC(134,`
    `),hu(),xC(135,`
  `),hu(),xC(136,`

  `),ls(137,`c-col`,2),xC(138,`
    `),ls(139,`c-card`,4),xC(140,`
      `),ls(141,`c-card-header`),xC(142,`
        `),ls(143,`strong`),xC(144,`Angular Chip`),hu(),xC(145,` `),ls(146,`small`),xC(147,`Variants and sizes`),hu(),xC(148,`
      `),hu(),xC(149,`
      `),ls(150,`c-card-body`),xC(151,`
        `),ls(152,`p`,5),xC(153,`
          Use the `),ls(154,`code`),xC(155,`color`),hu(),xC(156,` input for contextual variants and the `),ls(157,`code`),xC(158,`size`),hu(),xC(159,` input
          for different sizes.
        `),hu(),xC(160,`
        `),ls(161,`app-docs-example`,19),xC(162,`
          `),ls(163,`div`,20),xC(164,`
            `),ls(165,`c-chip`,21),xC(166,`Product`),hu(),xC(167,`
            `),ls(168,`c-chip`,22),xC(169,`Active product`),hu(),xC(170,`
            `),ls(171,`c-chip`,23),xC(172,`Published`),hu(),xC(173,`
            `),ls(174,`c-chip`,24),xC(175,`Live`),hu(),xC(176,`
            `),ls(177,`c-chip`,25),xC(178,`Review`),hu(),xC(179,`
            `),ls(180,`c-chip`,26),xC(181,`Blocked`),hu(),xC(182,`
          `),hu(),xC(183,`
          `),ls(184,`div`,7),xC(185,`
            `),ls(186,`c-chip`,27),xC(187,`Small chip`),hu(),xC(188,`
            `),ls(189,`c-chip`),xC(190,`Default chip`),hu(),xC(191,`
            `),ls(192,`c-chip`,28),xC(193,`Large chip`),hu(),xC(194,`
            `),ls(195,`c-chip`,29),xC(196,`Outline primary`),hu(),xC(197,`
          `),hu(),xC(198,`
        `),hu(),xC(199,`
      `),hu(),xC(200,`
    `),hu(),xC(201,`

    `),ls(202,`c-card`,4),xC(203,`
      `),ls(204,`c-card-header`),xC(205,`
        `),ls(206,`strong`),xC(207,`Angular Chip`),hu(),xC(208,` `),ls(209,`small`),xC(210,`Interactive examples`),hu(),xC(211,`
      `),hu(),xC(212,`
      `),ls(213,`c-card-body`),xC(214,`
        `),ls(215,`p`,5),xC(216,`
          Chips support selection, removal, and disabled states using inputs like
          `),ls(217,`code`),xC(218,`selectable`),hu(),xC(219,`, `),ls(220,`code`),xC(221,`removable`),hu(),xC(222,`, and `),ls(223,`code`),xC(224,`disabled`),hu(),xC(225,`.
        `),hu(),xC(226,`
        `),ls(227,`app-docs-example`,30),xC(228,`
          `),ls(229,`div`,20),xC(230,`
            `),ls(231,`c-chip`,31),xC(232,`Selectable`),hu(),xC(233,`
            `),ls(234,`c-chip`,32,0),xC(236,`Selected`),hu(),xC(237,`
            `),VT(238,B,4,0),ls(239,`c-chip`,33),xC(240,`Disabled`),hu(),xC(241,`
          `),hu(),xC(242,`
          `),ls(243,`div`,7),xC(244,`
            `),VT(245,L,4,0),ls(246,`c-chip`,34,1),xC(248,`Filter: Priority`),hu(),xC(249,`
            `),ls(250,`c-chip`,35),xC(251,`Filter: Ready`),hu(),xC(252,`
          `),hu(),xC(253,`
        `),hu(),xC(254,`
      `),hu(),xC(255,`
    `),hu(),xC(256,`
  `),hu(),xC(257,`
`),hu()),i&2&&(lw(238),BT(l.removed().includes(`removable`)?-1:238),lw(7),BT(l.removed().includes(`team-alpha`)?-1:245))},dependencies:[U2,I1,Io,t1,xo,$,c,lc,g2,Xu],encapsulation:2})}};export{I as AppChipComponent};