import"./chunk-Bz_NFGRa.js";import"./chunk-C392UCpF.js";import{t as $}from"./chunk-W1tyHYam.js";import{t as c}from"./chunk-Bu_k628n.js";import{Ai as Mm,D as Fr,Dt as WE,Eo as xC,F as I1,Ft as YS,Ia as hu,Jt as bl,K as KC,Lt as Z2,Mi as Nm,On as ju,Ot as Wu,P as Hy,Ri as Pb,Tr as zu,W as K0,Xi as UT,Ya as lw,_o as ry,aa as WT,bt as U2,ir as t1,it as O2,k as GE,lt as Q2,mi as Eu,oa as Ww,ot as P2,po as qw,qa as ls,uo as qT,va as b,vn as h2,vr as xo,z as Io,zi as Pm}from"./main-2QI57MXT.js";function W(a,l){if(a&1&&(xC(0,`
              `),ls(1,`li`,31),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit;lw(2),ry(r)}}function q(a,l){if(a&1&&(xC(0,`
              `),ls(1,`li`,36),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit,o=l.$index;lw(),Mm(`active`,o===0),lw(),ry(r)}}function O(a,l){if(a&1&&(xC(0,`
              `),ls(1,`button`,37),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit,o=l.$index;lw(),Mm(`disabled`,o===0),lw(),ry(r)}}function J(a,l){if(a&1&&(xC(0,`
              `),ls(1,`a`,38),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit,o=l.$index,p=l.$count;lw(),Mm(`active`,o===0)(`disabled`,o===p-1),lw(),ry(r)}}function K(a,l){if(a&1&&(xC(0,`
              `),ls(1,`li`,31),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit;lw(2),ry(r)}}function Q(a,l){if(a&1&&(xC(0,`
            `),ls(1,`ul`,39),xC(2,`
              `),ls(3,`li`,31),xC(4,`Cras justo odio`),hu(),xC(5,`
              `),ls(6,`li`,31),xC(7,`Dapibus ac facilisis in`),hu(),xC(8,`
              `),ls(9,`li`,31),xC(10,`Morbi leo risus`),hu(),xC(11,`
            `),hu(),xC(12,`
          `)),a&2){let r=l.$implicit;lw(),Mm(`horizontal`,r)}}function X(a,l){if(a&1&&(xC(0,`
              `),ls(1,`li`,40),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit;lw(),Mm(`color`,r),lw(),Eu(`
                A simple `,r,` list group item
              `)}}function Y(a,l){if(a&1&&(xC(0,`
              `),ls(1,`a`,41),xC(2),hu(),xC(3,`
            `)),a&2){let r=l.$implicit;lw(),Mm(`color`,r),lw(),Eu(`
                A simple `,r,` list group item
              `)}}function Z(a,l){if(a&1&&(xC(0,`
              `),ls(1,`button`,42),xC(2),ls(3,`c-badge`,43),xC(4),hu(),xC(5,`
              `),hu(),xC(6,`
            `)),a&2){let r=l.$implicit,o=l.$index,p=l.$count;lw(),Mm(`disabled`,o===p-1),lw(),Eu(`
                `,r,`
                `),lw(),Mm(`color`,o===p-1?`secondary`:`primary`),lw(),ry(o+1)}}var R=class a{constructor(){this.formBuilder=b(WE);this.breakpoints=[!0,`sm`,`md`,`lg`,`xl`,`xxl`];this.colors=[`primary`,`secondary`,`success`,`danger`,`warning`,`info`,`light`,`dark`];this.checkBoxes=this.formBuilder.group({one:!1,two:!1,three:!0,four:!0,five:{value:!1,disabled:!0}});this.sampleList=[`Cras justo odio`,`Dapibus ac facilisis in`,`Morbi leo risus`,`Porta ac consectetur ac`,`Vestibulum at eros`]}setValue(l){let r=this.checkBoxes.get(l)?.value,o=this.checkBoxes.getRawValue();o[l]=!r,this.checkBoxes.setValue(o)}logValue(){console.log(this.checkBoxes.value),this.checkBoxes.reset()}getValue(l){return this.checkBoxes.get(l)}static{this.ɵfac=function(r){return new(r||a)}}static{this.ɵcmp=Pb({type:a,selectors:[[`app-list-groups`]],decls:477,vars:3,consts:[[`xs`,`12`],[`href`,`components/list-group`,`title`,`List Group`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/list-group`],[`cListGroup`,``],[`href`,`components/list-group/#active-items`],[`href`,`components/list-group/#disabled-items`],[`href`,`components/list-group/#links-and-buttons`],[`href`,`components/list-group/#flush`],[`cListGroup`,``,`flush`,``],[`href`,`components/list-group/#contextual-classes`],[`cListGroup`,``,1,`mb-3`],[1,`text-body-secondary`,`small`,`mt-1`],[`href`,`components/list-group/#with-badges`],[`href`,`https://coreui.io/docs/utilities/flex/`],[`href`,`components/list-group/#custom-content`],[`cListGroupItem`,``,`href`,``,3,`active`],[1,`d-flex`,`w-100`,`justify-content-between`],[1,`mb-1`],[`cListGroupItem`,``,`href`,``],[1,`text-body-secondary`],[`href`,`components/list-group/#checkboxes-and-radios`],[`cForm`,``,3,`ngSubmit`,`formGroup`],[`cListGroup`,``,3,`flush`],[`cListGroupItem`,``,`type`,`button`,3,`click`],[`cFormCheckInput`,``,`formControlName`,`one`,`type`,`checkbox`],[`cFormCheckLabel`,``],[`cListGroupItem`,``,2,`cursor`,`pointer`],[`cFormCheckInput`,``,`formControlName`,`two`,`type`,`checkbox`],[1,`ms-1`],[`cListGroupItem`,``],[`cFormCheckInput`,``,`formControlName`,`three`,`type`,`checkbox`],[`cFormCheckInput`,``,`formControlName`,`four`,`type`,`checkbox`],[`cFormCheckInput`,``,`formControlName`,`five`,`type`,`checkbox`],[`cButton`,``,`type`,`submit`,1,`mt-3`],[`cListGroupItem`,``,3,`active`],[`cListGroupItem`,``,3,`disabled`],[`href`,``,`cListGroupItem`,``,3,`active`,`disabled`],[`cListGroup`,``,1,`mb-2`,3,`horizontal`],[`cListGroupItem`,``,3,`color`],[`cListGroupItem`,``,`href`,``,3,`color`],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`,3,`disabled`],[`shape`,`rounded-pill`,3,`color`]],template:function(r,o){r&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular List Group`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Basic example`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,3),xC(20,`
          The default list group is an unordered list with items and the proper
          CSS classes. Build upon it with the options that follow, or with your
          CSS as required.
        `),hu(),xC(21,`
        `),ls(22,`app-docs-example`,4),xC(23,`
          `),ls(24,`ul`,5),xC(25,`
            `),WT(26,W,4,1,null,null,UT),hu(),xC(28,`
        `),hu(),xC(29,`
      `),hu(),xC(30,`
    `),hu(),xC(31,`
  `),hu(),xC(32,`
  `),ls(33,`c-col`,0),xC(34,`
    `),ls(35,`c-card`,2),xC(36,`
      `),ls(37,`c-card-header`),xC(38,`
        `),ls(39,`strong`),xC(40,`Angular List Group`),hu(),xC(41,` `),ls(42,`small`),xC(43,`Active items`),hu(),xC(44,`
      `),hu(),xC(45,`
      `),ls(46,`c-card-body`),xC(47,`
        `),ls(48,`p`,3),xC(49,`
          Add `),ls(50,`code`),xC(51,`active`),hu(),xC(52,` boolean property to a
          `),ls(53,`code`),xC(54,`cListGroupItem`),hu(),xC(55,` to show the current active selection.
        `),hu(),xC(56,`
        `),ls(57,`app-docs-example`,6),xC(58,`
          `),ls(59,`ul`,5),xC(60,`
            `),WT(61,q,4,2,null,null,UT),hu(),xC(63,`
        `),hu(),xC(64,`
      `),hu(),xC(65,`
    `),hu(),xC(66,`
  `),hu(),xC(67,`
  `),ls(68,`c-col`,0),xC(69,`
    `),ls(70,`c-card`,2),xC(71,`
      `),ls(72,`c-card-header`),xC(73,`
        `),ls(74,`strong`),xC(75,`Angular List Group`),hu(),xC(76,` `),ls(77,`small`),xC(78,`Disabled items`),hu(),xC(79,`
      `),hu(),xC(80,`
      `),ls(81,`c-card-body`),xC(82,`
        `),ls(83,`p`,3),xC(84,`
          Add `),ls(85,`code`),xC(86,`disabled`),hu(),xC(87,` boolean property to a
          `),ls(88,`code`),xC(89,`cListGroupItem`),hu(),xC(90,` to make it appear disabled.
        `),hu(),xC(91,`
        `),ls(92,`app-docs-example`,7),xC(93,`
          `),ls(94,`div`,5),xC(95,`
            `),WT(96,O,4,2,null,null,UT),hu(),xC(98,`
        `),hu(),xC(99,`
      `),hu(),xC(100,`
    `),hu(),xC(101,`
  `),hu(),xC(102,`
  `),ls(103,`c-col`,0),xC(104,`
    `),ls(105,`c-card`,2),xC(106,`
      `),ls(107,`c-card-header`),xC(108,`
        `),ls(109,`strong`),xC(110,`Angular List Group`),hu(),xC(111,` `),ls(112,`small`),xC(113,`Links and buttons`),hu(),xC(114,`
      `),hu(),xC(115,`
      `),ls(116,`c-card-body`),xC(117,`
        `),ls(118,`p`,3),xC(119,`
          Use `),ls(120,`code`),xC(121,`<a>`),hu(),xC(122,`s or `),ls(123,`code`),xC(124,`<button>`),hu(),xC(125,`s to create
          `),ls(126,`em`),xC(127,`actionable`),hu(),xC(128,` list group items with hover, disabled, and active
          states with `),ls(129,`code`),xC(130,`a`),hu(),xC(131,` or `),ls(132,`code`),xC(133,`button`),hu(),xC(134,`. We
          separate these pseudo-classes to ensure list groups made of
          non-interactive elements (like `),ls(135,`code`),xC(136,`<li>`),hu(),xC(137,` or
          `),ls(138,`code`),xC(139,`<div>`),hu(),xC(140,`) don't provide a click or tap affordance.
        `),hu(),xC(141,`
        `),ls(142,`app-docs-example`,8),xC(143,`
          `),ls(144,`div`,5),xC(145,`
            `),WT(146,J,4,3,null,null,UT),hu(),xC(148,`
        `),hu(),xC(149,`
      `),hu(),xC(150,`
    `),hu(),xC(151,`
  `),hu(),xC(152,`
  `),ls(153,`c-col`,0),xC(154,`
    `),ls(155,`c-card`,2),xC(156,`
      `),ls(157,`c-card-header`),xC(158,`
        `),ls(159,`strong`),xC(160,`Angular List Group`),hu(),xC(161,` `),ls(162,`small`),xC(163,`Flush`),hu(),xC(164,`
      `),hu(),xC(165,`
      `),ls(166,`c-card-body`),xC(167,`
        `),ls(168,`p`,3),xC(169,`
          Add `),ls(170,`code`),xC(171,`flush`),hu(),xC(172,` boolean property to remove some borders and
          rounded corners to render list group items edge-to-edge in a parent
          container (e.g., cards).
        `),hu(),xC(173,`
        `),ls(174,`app-docs-example`,9),xC(175,`
          `),ls(176,`ul`,10),xC(177,`
            `),WT(178,K,4,1,null,null,UT),hu(),xC(180,`
        `),hu(),xC(181,`
      `),hu(),xC(182,`
    `),hu(),xC(183,`
  `),hu(),xC(184,`
  `),ls(185,`c-col`,0),xC(186,`
    `),ls(187,`c-card`,2),xC(188,`
      `),ls(189,`c-card-header`),xC(190,`
        `),ls(191,`strong`),xC(192,`Angular List Group`),hu(),xC(193,` `),ls(194,`small`),xC(195,`Horizontal`),hu(),xC(196,`
      `),hu(),xC(197,`
      `),ls(198,`c-card-body`),xC(199,`
        `),ls(200,`p`,3),xC(201,`
          Add `),ls(202,`code`),xC(203,`layout="horizontal"`),hu(),xC(204,` to change the layout of
          list group items from vertical to horizontal across all breakpoints. `),Nm(205,`br`),xC(206,`
          Alternatively, choose a responsive variant
          `),ls(207,`code`),xC(208,`[horizontal]="sm | md | lg | xl | xxl"`),hu(),xC(209,`
          to make a list group horizontal starting at that breakpoint's
          `),ls(210,`code`),xC(211,`min-width`),hu(),xC(212,`. `),Nm(213,`br`),xC(214,`
          Currently `),ls(215,`strong`),xC(216,`horizontal list groups cannot be combined with flush list groups.`),hu(),xC(217,`
        `),hu(),xC(218,`
        `),ls(219,`app-docs-example`,9),xC(220,`
          `),WT(221,Q,13,1,null,null,UT),hu(),xC(223,`
      `),hu(),xC(224,`
    `),hu(),xC(225,`
  `),hu(),xC(226,`
  `),ls(227,`c-col`,0),xC(228,`
    `),ls(229,`c-card`,2),xC(230,`
      `),ls(231,`c-card-header`),xC(232,`
        `),ls(233,`strong`),xC(234,`Angular List Group`),hu(),xC(235,` `),ls(236,`small`),xC(237,`Contextual classes`),hu(),xC(238,`
      `),hu(),xC(239,`
      `),ls(240,`c-card-body`),xC(241,`
        `),ls(242,`p`,3),xC(243,`
          Use contextual classes to style list items with a stateful background
          and color.
        `),hu(),xC(244,`
        `),ls(245,`app-docs-example`,11),xC(246,`
          `),ls(247,`ul`,12),xC(248,`
            `),WT(249,X,4,2,null,null,UT),hu(),xC(251,`
        `),hu(),xC(252,`
        `),ls(253,`p`,13),xC(254,`
          Contextual classes also work with `),ls(255,`code`),xC(256,`<a>`),hu(),xC(257,` or
          `),ls(258,`code`),xC(259,`<button>`),hu(),xC(260,`. Note the addition of the hover styles
          here not present in the previous example. Also supported is the
          `),ls(261,`code`),xC(262,`active`),hu(),xC(263,` state; apply it to indicate an active selection on
          a contextual list group item.
        `),hu(),xC(264,`
        `),ls(265,`app-docs-example`,11),xC(266,`
          `),ls(267,`div`,5),xC(268,`
            `),WT(269,Y,4,2,null,null,UT),hu(),xC(271,`
        `),hu(),xC(272,`
      `),hu(),xC(273,`
    `),hu(),xC(274,`
  `),hu(),xC(275,`
  `),ls(276,`c-col`,0),xC(277,`
    `),ls(278,`c-card`,2),xC(279,`
      `),ls(280,`c-card-header`),xC(281,`
        `),ls(282,`strong`),xC(283,`Angular List Group`),hu(),xC(284,` `),ls(285,`small`),xC(286,`With badges`),hu(),xC(287,`
      `),hu(),xC(288,`
      `),ls(289,`c-card-body`),xC(290,`
        `),ls(291,`p`,3),xC(292,`
          Add badges to any list group item to show unread counts, activity, and
          more.
        `),hu(),xC(293,`
        `),ls(294,`app-docs-example`,14),xC(295,`
          `),ls(296,`div`,5),xC(297,`
            `),WT(298,Z,7,4,null,null,UT),hu(),xC(300,`
        `),hu(),xC(301,`
      `),hu(),xC(302,`
    `),hu(),xC(303,`
  `),hu(),xC(304,`
  `),ls(305,`c-col`,0),xC(306,`
    `),ls(307,`c-card`,2),xC(308,`
      `),ls(309,`c-card-header`),xC(310,`
        `),ls(311,`strong`),xC(312,`Angular List Group`),hu(),xC(313,` `),ls(314,`small`),xC(315,`Custom content`),hu(),xC(316,`
      `),hu(),xC(317,`
      `),ls(318,`c-card-body`),xC(319,`
        `),ls(320,`p`,3),xC(321,`
          Add nearly any HTML within, even for linked list groups like the one
          below, with the help of
          `),ls(322,`a`,15),xC(323,`flexbox utilities`),hu(),xC(324,`.
        `),hu(),xC(325,`
        `),ls(326,`app-docs-example`,16),xC(327,`
          `),ls(328,`div`,5),xC(329,`
            `),ls(330,`a`,17),xC(331,`
              `),ls(332,`div`,18),xC(333,`
                `),ls(334,`h5`,19),xC(335,`List group item heading`),hu(),xC(336,`
                `),ls(337,`small`),xC(338,`3 days ago`),hu(),xC(339,`
              `),hu(),xC(340,`
              `),ls(341,`p`,19),xC(342,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),hu(),xC(343,`
              `),ls(344,`small`),xC(345,`Donec id elit non mi porta.`),hu(),xC(346,`
            `),hu(),xC(347,`
            `),ls(348,`a`,20),xC(349,`
              `),ls(350,`div`,18),xC(351,`
                `),ls(352,`h5`,19),xC(353,`List group item heading`),hu(),xC(354,`
                `),ls(355,`small`,21),xC(356,`3 days ago`),hu(),xC(357,`
              `),hu(),xC(358,`
              `),ls(359,`p`,19),xC(360,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),hu(),xC(361,`
              `),ls(362,`small`,21),xC(363,`Donec id elit non mi porta.`),hu(),xC(364,`
            `),hu(),xC(365,`
            `),ls(366,`a`,20),xC(367,`
              `),ls(368,`div`,18),xC(369,`
                `),ls(370,`h5`,19),xC(371,`List group item heading`),hu(),xC(372,`
                `),ls(373,`small`,21),xC(374,`3 days ago`),hu(),xC(375,`
              `),hu(),xC(376,`
              `),ls(377,`p`,19),xC(378,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),hu(),xC(379,`
              `),ls(380,`small`,21),xC(381,`Donec id elit non mi porta.`),hu(),xC(382,`
            `),hu(),xC(383,`
          `),hu(),xC(384,`
        `),hu(),xC(385,`
      `),hu(),xC(386,`
    `),hu(),xC(387,`
  `),hu(),xC(388,`
  `),ls(389,`c-col`,0),xC(390,`
    `),ls(391,`c-card`,2),xC(392,`
      `),ls(393,`c-card-header`),xC(394,`
        `),ls(395,`strong`),xC(396,`Angular List Group`),hu(),xC(397,` `),ls(398,`small`),xC(399,`Checkboxes and radios`),hu(),xC(400,`
      `),hu(),xC(401,`
      `),ls(402,`c-card-body`),xC(403,`
        `),ls(404,`p`,3),xC(405,`
          Place CoreUI's checkboxes and radios within list group items and
          customize as needed.
        `),hu(),xC(406,`
        `),ls(407,`app-docs-example`,22),xC(408,`
          `),ls(409,`form`,23),Pm(`ngSubmit`,function(){return o.logValue()}),xC(410,`
            `),ls(411,`ul`,24),xC(412,`
              `),ls(413,`button`,25),Pm(`click`,function(){return o.setValue(`one`)}),xC(414,`
                `),ls(415,`c-form-check`),xC(416,`
                  `),ls(417,`input`,26),Ww(),hu(),xC(418,`
                  `),ls(419,`label`,27),xC(420,`Cras justo odio`),hu(),xC(421,`
                `),hu(),xC(422,`
              `),hu(),xC(423,`
              `),ls(424,`label`,28),xC(425,`
                `),ls(426,`c-form-check`),xC(427,`
                  `),ls(428,`input`,29),Ww(),hu(),xC(429,`
                  `),ls(430,`span`,30),xC(431,`Dapibus ac facilisis in`),hu(),xC(432,`
                `),hu(),xC(433,`
              `),hu(),xC(434,`
              `),ls(435,`li`,31),xC(436,`
                `),ls(437,`c-form-check`),xC(438,`
                  `),ls(439,`input`,32),Ww(),hu(),xC(440,`
                  `),ls(441,`label`,27),xC(442,`Morbi leo risus`),hu(),xC(443,`
                `),hu(),xC(444,`
              `),hu(),xC(445,`
              `),ls(446,`li`,31),xC(447,`
                `),ls(448,`c-form-check`),xC(449,`
                  `),ls(450,`input`,33),Ww(),hu(),xC(451,`
                  `),ls(452,`label`,27),xC(453,`Orta ac consectetur ac`),hu(),xC(454,`
                `),hu(),xC(455,`
              `),hu(),xC(456,`
              `),ls(457,`li`,31),xC(458,`
                `),ls(459,`c-form-check`),xC(460,`
                  `),ls(461,`input`,34),Ww(),hu(),xC(462,`
                  `),ls(463,`label`,27),xC(464,`Vestibulum at eros`),hu(),xC(465,`
                `),hu(),xC(466,`
              `),hu(),xC(467,`
            `),hu(),xC(468,`
            `),ls(469,`button`,35),xC(470,`Submit`),hu(),xC(471,`
          `),hu(),xC(472,`
        `),hu(),xC(473,`
      `),hu(),xC(474,`
    `),hu(),xC(475,`
  `),hu(),xC(476,`
`),hu()),r&2&&(lw(26),qT(o.sampleList),lw(35),qT(o.sampleList),lw(35),qT(o.sampleList),lw(50),qT(o.sampleList),lw(32),qT(o.sampleList),lw(43),qT(o.breakpoints),lw(28),qT(o.colors),lw(20),qT(o.colors),lw(29),qT(o.sampleList),lw(32),Mm(`active`,!0),lw(79),Mm(`formGroup`,o.checkBoxes),lw(2),Mm(`flush`,!0),lw(6),qw(),lw(11),qw(),lw(11),qw(),lw(11),qw(),lw(11),qw())},dependencies:[U2,I1,Io,t1,xo,$,Q2,Z2,h2,Wu,GE,YS,bl,KC,ju,zu,O2,P2,Hy,K0,Fr,c],encapsulation:2})}};export{R as ListGroupsComponent};