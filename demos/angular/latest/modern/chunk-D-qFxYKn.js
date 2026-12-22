import"./chunk-BLYbLwej.js";import"./chunk-BImsvJ1C.js";import{t as $}from"./chunk-z304_Xei.js";import{t as c}from"./chunk-ChDGb1n8.js";import{Da as ff,Fa as hu,Ji as UT,Mt as X2,Sn as i1,Ta as eC,Ua as lC,Va as kC,Wi as St,Zi as Vm,b as D2,dn as ep,io as pw,jn as lc,ni as Am,qi as Tf,ro as pf,si as Cf,so as qT,vo as tC,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-QWHBDWMN.js";function B(a,r){if(a&1){let i=eC();kC(0,`
              `),cs(1,`c-chip`,36),Vm(`remove`,function(){ff(i);let c=tC(),o=lC(235);return pf(c.remove(`removable`,o))}),kC(2,`Removable`),hu(),kC(3,`
            `)}}function L(a,r){if(a&1){let i=eC();kC(0,`
              `),cs(1,`c-chip`,37),Vm(`remove`,function(){ff(i);let c=tC(),o=lC(247);return pf(c.remove(`team-alpha`,o))}),kC(2,`Team Alpha`),hu(),kC(3,`
            `)}}var I=class a{constructor(){this.removed=St([])}remove(r,i){i.focus(),this.removed.update(l=>[...l,r])}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=Hb({type:a,selectors:[[`app-chip`]],decls:258,vars:2,consts:[[`selectedChip`,``],[`priorityChip`,``],[`xs`,`12`],[`href`,`components/chip`,`title`,`Chip`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip#basic-chips`],[1,`d-flex`,`flex-wrap`,`gap-2`],[`href`,`components/chip#outline-chips`],[`variant`,`outline`],[`href`,`components/chip#chips-with-icons`],[1,`chip-icon`],[`cIcon`,``,`name`,`cilUser`],[`cIcon`,``,`name`,`cilList`],[`href`,`components/chip#chips-with-avatars`],[`src`,`./assets/images/avatars/1.jpg`,`width`,`16`,`height`,`16`,`alt`,``,1,`chip-img`],[`src`,`./assets/images/avatars/4.jpg`,`width`,`16`,`height`,`16`,`alt`,``,1,`chip-img`],[`color`,`primary`,`textColor`,`white`,`aria-hidden`,`true`],[`color`,`success`,`textColor`,`white`,`aria-hidden`,`true`],[`href`,`components/chip#variants`],[1,`d-flex`,`flex-wrap`,`gap-2`,`mb-3`],[`color`,`primary`,`clickable`,``],[`color`,`primary`,`active`,``],[`color`,`success`,`clickable`,``],[`color`,`success`,`active`,``],[`color`,`warning`,`clickable`,``],[`color`,`danger`,`active`,``],[`size`,`sm`],[`size`,`lg`],[`variant`,`outline`,`color`,`primary`,`clickable`,``],[`href`,`components/chip#interactive-chips`],[`selectable`,``],[`selectable`,``,`selected`,``],[`disabled`,``],[`variant`,`outline`,`color`,`info`,`selectable`,``],[`variant`,`outline`,`color`,`success`,`selectable`,``,`selected`,``],[`removable`,``,3,`remove`],[`size`,`lg`,`removable`,``,3,`remove`]],template:function(i,l){i&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,2),kC(3,`
    `),Am(4,`app-docs-components`,3),kC(5,`
    `),cs(6,`c-card`,4),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Chip`),hu(),kC(12,` `),cs(13,`small`),kC(14,`Basic and outline`),hu(),kC(15,`
      `),hu(),kC(16,`
      `),cs(17,`c-card-body`),kC(18,`
        `),cs(19,`p`,5),kC(20,`
          Chips are compact UI elements for labels, filters, and quick selections. Use the
          `),cs(21,`code`),kC(22,`c-chip`),hu(),kC(23,` component with optional `),cs(24,`code`),kC(25,`variant`),hu(),kC(26,` input.
        `),hu(),kC(27,`
        `),cs(28,`app-docs-example`,6),kC(29,`
          `),cs(30,`div`,7),kC(31,`
            `),cs(32,`c-chip`),kC(33,`Basic chip`),hu(),kC(34,`
            `),cs(35,`c-chip`),kC(36,`Frontend`),hu(),kC(37,`
            `),cs(38,`c-chip`),kC(39,`Design system`),hu(),kC(40,`
            `),cs(41,`c-chip`),kC(42,`Documentation`),hu(),kC(43,`
          `),hu(),kC(44,`
        `),hu(),kC(45,`
        `),cs(46,`p`,5),kC(47,`
          Add `),cs(48,`code`),kC(49,`variant="outline"`),hu(),kC(50,` to create a lighter, bordered appearance.
        `),hu(),kC(51,`
        `),cs(52,`app-docs-example`,8),kC(53,`
          `),cs(54,`div`,7),kC(55,`
            `),cs(56,`c-chip`,9),kC(57,`Outline chip`),hu(),kC(58,`
            `),cs(59,`c-chip`,9),kC(60,`Product`),hu(),kC(61,`
            `),cs(62,`c-chip`,9),kC(63,`Marketing`),hu(),kC(64,`
            `),cs(65,`c-chip`,9),kC(66,`Analytics`),hu(),kC(67,`
          `),hu(),kC(68,`
        `),hu(),kC(69,`
      `),hu(),kC(70,`
    `),hu(),kC(71,`

    `),cs(72,`c-card`,4),kC(73,`
      `),cs(74,`c-card-header`),kC(75,`
        `),cs(76,`strong`),kC(77,`Angular Chip`),hu(),kC(78,` `),cs(79,`small`),kC(80,`With icons and avatars`),hu(),kC(81,`
      `),hu(),kC(82,`
      `),cs(83,`c-card-body`),kC(84,`
        `),cs(85,`p`,5),kC(86,`
          Chips can include icons, user avatars, or avatar components to make tags easier to scan.
        `),hu(),kC(87,`
        `),cs(88,`app-docs-example`,10),kC(89,`
          `),cs(90,`div`,7),kC(91,`
            `),cs(92,`c-chip`),kC(93,`
              `),cs(94,`span`,11),Tf(),Am(95,`svg`,12),hu(),kC(96,`
              Team member
            `),hu(),kC(97,`
            `),Cf(),cs(98,`c-chip`),kC(99,`
              `),cs(100,`span`,11),Tf(),Am(101,`svg`,13),hu(),kC(102,`
              Backlog item
            `),hu(),kC(103,`
          `),hu(),kC(104,`
        `),hu(),kC(105,`
        `),Cf(),cs(106,`app-docs-example`,14),kC(107,`
          `),cs(108,`div`,7),kC(109,`
            `),cs(110,`c-chip`),kC(111,`
              `),Am(112,`img`,15),kC(113,`
              Olivia Martin
            `),hu(),kC(114,`
            `),cs(115,`c-chip`),kC(116,`
              `),Am(117,`img`,16),kC(118,`
              Ethan Carter
            `),hu(),kC(119,`
            `),cs(120,`c-chip`),kC(121,`
              `),cs(122,`c-avatar`,17),kC(123,`A`),hu(),kC(124,`
              Account manager
            `),hu(),kC(125,`
            `),cs(126,`c-chip`),kC(127,`
              `),cs(128,`c-avatar`,18),kC(129,`Q`),hu(),kC(130,`
              QA owner
            `),hu(),kC(131,`
          `),hu(),kC(132,`
        `),hu(),kC(133,`
      `),hu(),kC(134,`
    `),hu(),kC(135,`
  `),hu(),kC(136,`

  `),cs(137,`c-col`,2),kC(138,`
    `),cs(139,`c-card`,4),kC(140,`
      `),cs(141,`c-card-header`),kC(142,`
        `),cs(143,`strong`),kC(144,`Angular Chip`),hu(),kC(145,` `),cs(146,`small`),kC(147,`Variants and sizes`),hu(),kC(148,`
      `),hu(),kC(149,`
      `),cs(150,`c-card-body`),kC(151,`
        `),cs(152,`p`,5),kC(153,`
          Use the `),cs(154,`code`),kC(155,`color`),hu(),kC(156,` input for contextual variants and the `),cs(157,`code`),kC(158,`size`),hu(),kC(159,` input
          for different sizes.
        `),hu(),kC(160,`
        `),cs(161,`app-docs-example`,19),kC(162,`
          `),cs(163,`div`,20),kC(164,`
            `),cs(165,`c-chip`,21),kC(166,`Product`),hu(),kC(167,`
            `),cs(168,`c-chip`,22),kC(169,`Active product`),hu(),kC(170,`
            `),cs(171,`c-chip`,23),kC(172,`Published`),hu(),kC(173,`
            `),cs(174,`c-chip`,24),kC(175,`Live`),hu(),kC(176,`
            `),cs(177,`c-chip`,25),kC(178,`Review`),hu(),kC(179,`
            `),cs(180,`c-chip`,26),kC(181,`Blocked`),hu(),kC(182,`
          `),hu(),kC(183,`
          `),cs(184,`div`,7),kC(185,`
            `),cs(186,`c-chip`,27),kC(187,`Small chip`),hu(),kC(188,`
            `),cs(189,`c-chip`),kC(190,`Default chip`),hu(),kC(191,`
            `),cs(192,`c-chip`,28),kC(193,`Large chip`),hu(),kC(194,`
            `),cs(195,`c-chip`,29),kC(196,`Outline primary`),hu(),kC(197,`
          `),hu(),kC(198,`
        `),hu(),kC(199,`
      `),hu(),kC(200,`
    `),hu(),kC(201,`

    `),cs(202,`c-card`,4),kC(203,`
      `),cs(204,`c-card-header`),kC(205,`
        `),cs(206,`strong`),kC(207,`Angular Chip`),hu(),kC(208,` `),cs(209,`small`),kC(210,`Interactive examples`),hu(),kC(211,`
      `),hu(),kC(212,`
      `),cs(213,`c-card-body`),kC(214,`
        `),cs(215,`p`,5),kC(216,`
          Chips support selection, removal, and disabled states using inputs like
          `),cs(217,`code`),kC(218,`selectable`),hu(),kC(219,`, `),cs(220,`code`),kC(221,`removable`),hu(),kC(222,`, and `),cs(223,`code`),kC(224,`disabled`),hu(),kC(225,`.
        `),hu(),kC(226,`
        `),cs(227,`app-docs-example`,30),kC(228,`
          `),cs(229,`div`,20),kC(230,`
            `),cs(231,`c-chip`,31),kC(232,`Selectable`),hu(),kC(233,`
            `),cs(234,`c-chip`,32,0),kC(236,`Selected`),hu(),kC(237,`
            `),UT(238,B,4,0),cs(239,`c-chip`,33),kC(240,`Disabled`),hu(),kC(241,`
          `),hu(),kC(242,`
          `),cs(243,`div`,7),kC(244,`
            `),UT(245,L,4,0),cs(246,`c-chip`,34,1),kC(248,`Filter: Priority`),hu(),kC(249,`
            `),cs(250,`c-chip`,35),kC(251,`Filter: Ready`),hu(),kC(252,`
          `),hu(),kC(253,`
        `),hu(),kC(254,`
      `),hu(),kC(255,`
    `),hu(),kC(256,`
  `),hu(),kC(257,`
`),hu()),i&2&&(pw(238),qT(l.removed().includes(`removable`)?-1:238),pw(7),qT(l.removed().includes(`team-alpha`)?-1:245))},dependencies:[X2,T1,Io,i1,xo,$,c,lc,D2,ep],encapsulation:2})}};export{I as AppChipComponent};