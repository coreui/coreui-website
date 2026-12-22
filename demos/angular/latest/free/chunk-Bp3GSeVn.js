import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{$ as Jn,$t as S,Bn as aF,Er as h,Fr as ii,I as Gle,It as Ote,Mi as sle,Mt as Oe,Ni as t2,P as Fte,Qr as mU,St as Nle,Ti as ri,V as Hi,Vi as ue,Yt as Re,Zi as vx,_ as DU,_i as pH,an as Tle,ba as zle,c as Ate,ca as xle,ct as L,i as A,k as F,kn as Za,li as oF,ln as UU,mn as WH,nn as Ste,pa as ye,pn as Vle,ra as wte,t as $,vn as Xa}from"./main-LBLQAUVY.js";function W(a,l){if(a&1&&(ye(0,`
              `),F(1,`li`,31),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit;S(2),Re(r)}}function q(a,l){if(a&1&&(ye(0,`
              `),F(1,`li`,36),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit,o=l.$index;S(),$(`active`,o===0),S(),Re(r)}}function O(a,l){if(a&1&&(ye(0,`
              `),F(1,`button`,37),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit,o=l.$index;S(),$(`disabled`,o===0),S(),Re(r)}}function J(a,l){if(a&1&&(ye(0,`
              `),F(1,`a`,38),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit,o=l.$index,p=l.$count;S(),$(`active`,o===0)(`disabled`,o===p-1),S(),Re(r)}}function K(a,l){if(a&1&&(ye(0,`
              `),F(1,`li`,31),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit;S(2),Re(r)}}function Q(a,l){if(a&1&&(ye(0,`
            `),F(1,`ul`,39),ye(2,`
              `),F(3,`li`,31),ye(4,`Cras justo odio`),L(),ye(5,`
              `),F(6,`li`,31),ye(7,`Dapibus ac facilisis in`),L(),ye(8,`
              `),F(9,`li`,31),ye(10,`Morbi leo risus`),L(),ye(11,`
            `),L(),ye(12,`
          `)),a&2){let r=l.$implicit;S(),$(`horizontal`,r)}}function X(a,l){if(a&1&&(ye(0,`
              `),F(1,`li`,40),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit;S(),$(`color`,r),S(),Jn(`
                A simple `,r,` list group item
              `)}}function Y(a,l){if(a&1&&(ye(0,`
              `),F(1,`a`,41),ye(2),L(),ye(3,`
            `)),a&2){let r=l.$implicit;S(),$(`color`,r),S(),Jn(`
                A simple `,r,` list group item
              `)}}function Z(a,l){if(a&1&&(ye(0,`
              `),F(1,`button`,42),ye(2),F(3,`c-badge`,43),ye(4),L(),ye(5,`
              `),L(),ye(6,`
            `)),a&2){let r=l.$implicit,o=l.$index,p=l.$count;S(),$(`disabled`,o===p-1),S(),Jn(`
                `,r,`
                `),S(),$(`color`,o===p-1?`secondary`:`primary`),S(),Re(o+1)}}var R=class a{constructor(){this.formBuilder=h(Ote);this.breakpoints=[!0,`sm`,`md`,`lg`,`xl`,`xxl`];this.colors=[`primary`,`secondary`,`success`,`danger`,`warning`,`info`,`light`,`dark`];this.checkBoxes=this.formBuilder.group({one:!1,two:!1,three:!0,four:!0,five:{value:!1,disabled:!0}});this.sampleList=[`Cras justo odio`,`Dapibus ac facilisis in`,`Morbi leo risus`,`Porta ac consectetur ac`,`Vestibulum at eros`]}setValue(l){let r=this.checkBoxes.get(l)?.value,o=this.checkBoxes.getRawValue();o[l]=!r,this.checkBoxes.setValue(o)}logValue(){console.log(this.checkBoxes.value),this.checkBoxes.reset()}getValue(l){return this.checkBoxes.get(l)}static{this.ɵfac=function(r){return new(r||a)}}static{this.ɵcmp=A({type:a,selectors:[[`app-list-groups`]],decls:477,vars:3,consts:[[`xs`,`12`],[`href`,`components/list-group`,`title`,`List Group`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/list-group`],[`cListGroup`,``],[`href`,`components/list-group/#active-items`],[`href`,`components/list-group/#disabled-items`],[`href`,`components/list-group/#links-and-buttons`],[`href`,`components/list-group/#flush`],[`cListGroup`,``,`flush`,``],[`href`,`components/list-group/#contextual-classes`],[`cListGroup`,``,1,`mb-3`],[1,`text-body-secondary`,`small`,`mt-1`],[`href`,`components/list-group/#with-badges`],[`href`,`https://coreui.io/docs/utilities/flex/`],[`href`,`components/list-group/#custom-content`],[`cListGroupItem`,``,`href`,``,3,`active`],[1,`d-flex`,`w-100`,`justify-content-between`],[1,`mb-1`],[`cListGroupItem`,``,`href`,``],[1,`text-body-secondary`],[`href`,`components/list-group/#checkboxes-and-radios`],[`cForm`,``,3,`ngSubmit`,`formGroup`],[`cListGroup`,``,3,`flush`],[`cListGroupItem`,``,`type`,`button`,3,`click`],[`cFormCheckInput`,``,`formControlName`,`one`,`type`,`checkbox`],[`cFormCheckLabel`,``],[`cListGroupItem`,``,2,`cursor`,`pointer`],[`cFormCheckInput`,``,`formControlName`,`two`,`type`,`checkbox`],[1,`ms-1`],[`cListGroupItem`,``],[`cFormCheckInput`,``,`formControlName`,`three`,`type`,`checkbox`],[`cFormCheckInput`,``,`formControlName`,`four`,`type`,`checkbox`],[`cFormCheckInput`,``,`formControlName`,`five`,`type`,`checkbox`],[`cButton`,``,`type`,`submit`,1,`mt-3`],[`cListGroupItem`,``,3,`active`],[`cListGroupItem`,``,3,`disabled`],[`href`,``,`cListGroupItem`,``,3,`active`,`disabled`],[`cListGroup`,``,1,`mb-2`,3,`horizontal`],[`cListGroupItem`,``,3,`color`],[`cListGroupItem`,``,`href`,``,3,`color`],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`,3,`disabled`],[`shape`,`rounded-pill`,3,`color`]],template:function(r,o){r&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular List Group`),L(),ye(12,` `),F(13,`small`),ye(14,`Basic example`),L(),ye(15,`
      `),L(),ye(16,`
      `),F(17,`c-card-body`),ye(18,`
        `),F(19,`p`,3),ye(20,`
          The default list group is an unordered list with items and the proper
          CSS classes. Build upon it with the options that follow, or with your
          CSS as required.
        `),L(),ye(21,`
        `),F(22,`app-docs-example`,4),ye(23,`
          `),F(24,`ul`,5),ye(25,`
            `),ri(26,W,4,1,null,null,Hi),L(),ye(28,`
        `),L(),ye(29,`
      `),L(),ye(30,`
    `),L(),ye(31,`
  `),L(),ye(32,`
  `),F(33,`c-col`,0),ye(34,`
    `),F(35,`c-card`,2),ye(36,`
      `),F(37,`c-card-header`),ye(38,`
        `),F(39,`strong`),ye(40,`Angular List Group`),L(),ye(41,` `),F(42,`small`),ye(43,`Active items`),L(),ye(44,`
      `),L(),ye(45,`
      `),F(46,`c-card-body`),ye(47,`
        `),F(48,`p`,3),ye(49,`
          Add `),F(50,`code`),ye(51,`active`),L(),ye(52,` boolean property to a
          `),F(53,`code`),ye(54,`cListGroupItem`),L(),ye(55,` to show the current active selection.
        `),L(),ye(56,`
        `),F(57,`app-docs-example`,6),ye(58,`
          `),F(59,`ul`,5),ye(60,`
            `),ri(61,q,4,2,null,null,Hi),L(),ye(63,`
        `),L(),ye(64,`
      `),L(),ye(65,`
    `),L(),ye(66,`
  `),L(),ye(67,`
  `),F(68,`c-col`,0),ye(69,`
    `),F(70,`c-card`,2),ye(71,`
      `),F(72,`c-card-header`),ye(73,`
        `),F(74,`strong`),ye(75,`Angular List Group`),L(),ye(76,` `),F(77,`small`),ye(78,`Disabled items`),L(),ye(79,`
      `),L(),ye(80,`
      `),F(81,`c-card-body`),ye(82,`
        `),F(83,`p`,3),ye(84,`
          Add `),F(85,`code`),ye(86,`disabled`),L(),ye(87,` boolean property to a
          `),F(88,`code`),ye(89,`cListGroupItem`),L(),ye(90,` to make it appear disabled.
        `),L(),ye(91,`
        `),F(92,`app-docs-example`,7),ye(93,`
          `),F(94,`div`,5),ye(95,`
            `),ri(96,O,4,2,null,null,Hi),L(),ye(98,`
        `),L(),ye(99,`
      `),L(),ye(100,`
    `),L(),ye(101,`
  `),L(),ye(102,`
  `),F(103,`c-col`,0),ye(104,`
    `),F(105,`c-card`,2),ye(106,`
      `),F(107,`c-card-header`),ye(108,`
        `),F(109,`strong`),ye(110,`Angular List Group`),L(),ye(111,` `),F(112,`small`),ye(113,`Links and buttons`),L(),ye(114,`
      `),L(),ye(115,`
      `),F(116,`c-card-body`),ye(117,`
        `),F(118,`p`,3),ye(119,`
          Use `),F(120,`code`),ye(121,`<a>`),L(),ye(122,`s or `),F(123,`code`),ye(124,`<button>`),L(),ye(125,`s to create
          `),F(126,`em`),ye(127,`actionable`),L(),ye(128,` list group items with hover, disabled, and active
          states with `),F(129,`code`),ye(130,`a`),L(),ye(131,` or `),F(132,`code`),ye(133,`button`),L(),ye(134,`. We
          separate these pseudo-classes to ensure list groups made of
          non-interactive elements (like `),F(135,`code`),ye(136,`<li>`),L(),ye(137,` or
          `),F(138,`code`),ye(139,`<div>`),L(),ye(140,`) don't provide a click or tap affordance.
        `),L(),ye(141,`
        `),F(142,`app-docs-example`,8),ye(143,`
          `),F(144,`div`,5),ye(145,`
            `),ri(146,J,4,3,null,null,Hi),L(),ye(148,`
        `),L(),ye(149,`
      `),L(),ye(150,`
    `),L(),ye(151,`
  `),L(),ye(152,`
  `),F(153,`c-col`,0),ye(154,`
    `),F(155,`c-card`,2),ye(156,`
      `),F(157,`c-card-header`),ye(158,`
        `),F(159,`strong`),ye(160,`Angular List Group`),L(),ye(161,` `),F(162,`small`),ye(163,`Flush`),L(),ye(164,`
      `),L(),ye(165,`
      `),F(166,`c-card-body`),ye(167,`
        `),F(168,`p`,3),ye(169,`
          Add `),F(170,`code`),ye(171,`flush`),L(),ye(172,` boolean property to remove some borders and
          rounded corners to render list group items edge-to-edge in a parent
          container (e.g., cards).
        `),L(),ye(173,`
        `),F(174,`app-docs-example`,9),ye(175,`
          `),F(176,`ul`,10),ye(177,`
            `),ri(178,K,4,1,null,null,Hi),L(),ye(180,`
        `),L(),ye(181,`
      `),L(),ye(182,`
    `),L(),ye(183,`
  `),L(),ye(184,`
  `),F(185,`c-col`,0),ye(186,`
    `),F(187,`c-card`,2),ye(188,`
      `),F(189,`c-card-header`),ye(190,`
        `),F(191,`strong`),ye(192,`Angular List Group`),L(),ye(193,` `),F(194,`small`),ye(195,`Horizontal`),L(),ye(196,`
      `),L(),ye(197,`
      `),F(198,`c-card-body`),ye(199,`
        `),F(200,`p`,3),ye(201,`
          Add `),F(202,`code`),ye(203,`layout="horizontal"`),L(),ye(204,` to change the layout of
          list group items from vertical to horizontal across all breakpoints. `),Oe(205,`br`),ye(206,`
          Alternatively, choose a responsive variant
          `),F(207,`code`),ye(208,`[horizontal]="sm | md | lg | xl | xxl"`),L(),ye(209,`
          to make a list group horizontal starting at that breakpoint's
          `),F(210,`code`),ye(211,`min-width`),L(),ye(212,`. `),Oe(213,`br`),ye(214,`
          Currently `),F(215,`strong`),ye(216,`horizontal list groups cannot be combined with flush list groups.`),L(),ye(217,`
        `),L(),ye(218,`
        `),F(219,`app-docs-example`,9),ye(220,`
          `),ri(221,Q,13,1,null,null,Hi),L(),ye(223,`
      `),L(),ye(224,`
    `),L(),ye(225,`
  `),L(),ye(226,`
  `),F(227,`c-col`,0),ye(228,`
    `),F(229,`c-card`,2),ye(230,`
      `),F(231,`c-card-header`),ye(232,`
        `),F(233,`strong`),ye(234,`Angular List Group`),L(),ye(235,` `),F(236,`small`),ye(237,`Contextual classes`),L(),ye(238,`
      `),L(),ye(239,`
      `),F(240,`c-card-body`),ye(241,`
        `),F(242,`p`,3),ye(243,`
          Use contextual classes to style list items with a stateful background
          and color.
        `),L(),ye(244,`
        `),F(245,`app-docs-example`,11),ye(246,`
          `),F(247,`ul`,12),ye(248,`
            `),ri(249,X,4,2,null,null,Hi),L(),ye(251,`
        `),L(),ye(252,`
        `),F(253,`p`,13),ye(254,`
          Contextual classes also work with `),F(255,`code`),ye(256,`<a>`),L(),ye(257,` or
          `),F(258,`code`),ye(259,`<button>`),L(),ye(260,`. Note the addition of the hover styles
          here not present in the previous example. Also supported is the
          `),F(261,`code`),ye(262,`active`),L(),ye(263,` state; apply it to indicate an active selection on
          a contextual list group item.
        `),L(),ye(264,`
        `),F(265,`app-docs-example`,11),ye(266,`
          `),F(267,`div`,5),ye(268,`
            `),ri(269,Y,4,2,null,null,Hi),L(),ye(271,`
        `),L(),ye(272,`
      `),L(),ye(273,`
    `),L(),ye(274,`
  `),L(),ye(275,`
  `),F(276,`c-col`,0),ye(277,`
    `),F(278,`c-card`,2),ye(279,`
      `),F(280,`c-card-header`),ye(281,`
        `),F(282,`strong`),ye(283,`Angular List Group`),L(),ye(284,` `),F(285,`small`),ye(286,`With badges`),L(),ye(287,`
      `),L(),ye(288,`
      `),F(289,`c-card-body`),ye(290,`
        `),F(291,`p`,3),ye(292,`
          Add badges to any list group item to show unread counts, activity, and
          more.
        `),L(),ye(293,`
        `),F(294,`app-docs-example`,14),ye(295,`
          `),F(296,`div`,5),ye(297,`
            `),ri(298,Z,7,4,null,null,Hi),L(),ye(300,`
        `),L(),ye(301,`
      `),L(),ye(302,`
    `),L(),ye(303,`
  `),L(),ye(304,`
  `),F(305,`c-col`,0),ye(306,`
    `),F(307,`c-card`,2),ye(308,`
      `),F(309,`c-card-header`),ye(310,`
        `),F(311,`strong`),ye(312,`Angular List Group`),L(),ye(313,` `),F(314,`small`),ye(315,`Custom content`),L(),ye(316,`
      `),L(),ye(317,`
      `),F(318,`c-card-body`),ye(319,`
        `),F(320,`p`,3),ye(321,`
          Add nearly any HTML within, even for linked list groups like the one
          below, with the help of
          `),F(322,`a`,15),ye(323,`flexbox utilities`),L(),ye(324,`.
        `),L(),ye(325,`
        `),F(326,`app-docs-example`,16),ye(327,`
          `),F(328,`div`,5),ye(329,`
            `),F(330,`a`,17),ye(331,`
              `),F(332,`div`,18),ye(333,`
                `),F(334,`h5`,19),ye(335,`List group item heading`),L(),ye(336,`
                `),F(337,`small`),ye(338,`3 days ago`),L(),ye(339,`
              `),L(),ye(340,`
              `),F(341,`p`,19),ye(342,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),L(),ye(343,`
              `),F(344,`small`),ye(345,`Donec id elit non mi porta.`),L(),ye(346,`
            `),L(),ye(347,`
            `),F(348,`a`,20),ye(349,`
              `),F(350,`div`,18),ye(351,`
                `),F(352,`h5`,19),ye(353,`List group item heading`),L(),ye(354,`
                `),F(355,`small`,21),ye(356,`3 days ago`),L(),ye(357,`
              `),L(),ye(358,`
              `),F(359,`p`,19),ye(360,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),L(),ye(361,`
              `),F(362,`small`,21),ye(363,`Donec id elit non mi porta.`),L(),ye(364,`
            `),L(),ye(365,`
            `),F(366,`a`,20),ye(367,`
              `),F(368,`div`,18),ye(369,`
                `),F(370,`h5`,19),ye(371,`List group item heading`),L(),ye(372,`
                `),F(373,`small`,21),ye(374,`3 days ago`),L(),ye(375,`
              `),L(),ye(376,`
              `),F(377,`p`,19),ye(378,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),L(),ye(379,`
              `),F(380,`small`,21),ye(381,`Donec id elit non mi porta.`),L(),ye(382,`
            `),L(),ye(383,`
          `),L(),ye(384,`
        `),L(),ye(385,`
      `),L(),ye(386,`
    `),L(),ye(387,`
  `),L(),ye(388,`
  `),F(389,`c-col`,0),ye(390,`
    `),F(391,`c-card`,2),ye(392,`
      `),F(393,`c-card-header`),ye(394,`
        `),F(395,`strong`),ye(396,`Angular List Group`),L(),ye(397,` `),F(398,`small`),ye(399,`Checkboxes and radios`),L(),ye(400,`
      `),L(),ye(401,`
      `),F(402,`c-card-body`),ye(403,`
        `),F(404,`p`,3),ye(405,`
          Place CoreUI's checkboxes and radios within list group items and
          customize as needed.
        `),L(),ye(406,`
        `),F(407,`app-docs-example`,22),ye(408,`
          `),F(409,`form`,23),ue(`ngSubmit`,function(){return o.logValue()}),ye(410,`
            `),F(411,`ul`,24),ye(412,`
              `),F(413,`button`,25),ue(`click`,function(){return o.setValue(`one`)}),ye(414,`
                `),F(415,`c-form-check`),ye(416,`
                  `),F(417,`input`,26),oF(),L(),ye(418,`
                  `),F(419,`label`,27),ye(420,`Cras justo odio`),L(),ye(421,`
                `),L(),ye(422,`
              `),L(),ye(423,`
              `),F(424,`label`,28),ye(425,`
                `),F(426,`c-form-check`),ye(427,`
                  `),F(428,`input`,29),oF(),L(),ye(429,`
                  `),F(430,`span`,30),ye(431,`Dapibus ac facilisis in`),L(),ye(432,`
                `),L(),ye(433,`
              `),L(),ye(434,`
              `),F(435,`li`,31),ye(436,`
                `),F(437,`c-form-check`),ye(438,`
                  `),F(439,`input`,32),oF(),L(),ye(440,`
                  `),F(441,`label`,27),ye(442,`Morbi leo risus`),L(),ye(443,`
                `),L(),ye(444,`
              `),L(),ye(445,`
              `),F(446,`li`,31),ye(447,`
                `),F(448,`c-form-check`),ye(449,`
                  `),F(450,`input`,33),oF(),L(),ye(451,`
                  `),F(452,`label`,27),ye(453,`Orta ac consectetur ac`),L(),ye(454,`
                `),L(),ye(455,`
              `),L(),ye(456,`
              `),F(457,`li`,31),ye(458,`
                `),F(459,`c-form-check`),ye(460,`
                  `),F(461,`input`,34),oF(),L(),ye(462,`
                  `),F(463,`label`,27),ye(464,`Vestibulum at eros`),L(),ye(465,`
                `),L(),ye(466,`
              `),L(),ye(467,`
            `),L(),ye(468,`
            `),F(469,`button`,35),ye(470,`Submit`),L(),ye(471,`
          `),L(),ye(472,`
        `),L(),ye(473,`
      `),L(),ye(474,`
    `),L(),ye(475,`
  `),L(),ye(476,`
`),L()),r&2&&(S(26),ii(o.sampleList),S(35),ii(o.sampleList),S(35),ii(o.sampleList),S(50),ii(o.sampleList),S(32),ii(o.sampleList),S(43),ii(o.breakpoints),S(28),ii(o.colors),S(20),ii(o.colors),S(29),ii(o.sampleList),S(32),$(`active`,!0),S(79),$(`formGroup`,o.checkBoxes),S(2),$(`flush`,!0),S(6),aF(),S(11),aF(),S(11),aF(),S(11),aF(),S(11),aF())},dependencies:[Vle,UU,Za,DU,Xa,E,zle,Gle,sle,Fte,Ate,pH,Ste,wte,WH,t2,Tle,Nle,xle,vx,mU,c],encapsulation:2})}};export{R as ListGroupsComponent};