import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{$r as mle,Ar as jH,Bt as Rle,C as Dte,Cn as Za,Cr as h,E as Ele,Er as hte,It as Qn,Li as ti,Lr as kU,Mt as Pe,Ot as P,Pr as ji,Wr as lU,Yn as ce,a as A,an as Wae,ar as eF,br as gle,ci as ni,cn as X1,dn as Xa,fa as yle,fi as oH,h as Ce,ht as Mte,in as WH,ir as dx,l as B,ma as yte,na as w,t as $,vi as pU,wt as Ole,xi as pte,zt as Re}from"./main-ZNGSRLVT.js";function W(a,l){if(a&1&&(Ce(0,`
              `),P(1,`li`,31),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit;w(2),Pe(r)}}function q(a,l){if(a&1&&(Ce(0,`
              `),P(1,`li`,36),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit,o=l.$index;w(),$(`active`,o===0),w(),Pe(r)}}function O(a,l){if(a&1&&(Ce(0,`
              `),P(1,`button`,37),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit,o=l.$index;w(),$(`disabled`,o===0),w(),Pe(r)}}function J(a,l){if(a&1&&(Ce(0,`
              `),P(1,`a`,38),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit,o=l.$index,p=l.$count;w(),$(`active`,o===0)(`disabled`,o===p-1),w(),Pe(r)}}function K(a,l){if(a&1&&(Ce(0,`
              `),P(1,`li`,31),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit;w(2),Pe(r)}}function Q(a,l){if(a&1&&(Ce(0,`
            `),P(1,`ul`,39),Ce(2,`
              `),P(3,`li`,31),Ce(4,`Cras justo odio`),B(),Ce(5,`
              `),P(6,`li`,31),Ce(7,`Dapibus ac facilisis in`),B(),Ce(8,`
              `),P(9,`li`,31),Ce(10,`Morbi leo risus`),B(),Ce(11,`
            `),B(),Ce(12,`
          `)),a&2){let r=l.$implicit;w(),$(`horizontal`,r)}}function X(a,l){if(a&1&&(Ce(0,`
              `),P(1,`li`,40),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit;w(),$(`color`,r),w(),Qn(`
                A simple `,r,` list group item
              `)}}function Y(a,l){if(a&1&&(Ce(0,`
              `),P(1,`a`,41),Ce(2),B(),Ce(3,`
            `)),a&2){let r=l.$implicit;w(),$(`color`,r),w(),Qn(`
                A simple `,r,` list group item
              `)}}function Z(a,l){if(a&1&&(Ce(0,`
              `),P(1,`button`,42),Ce(2),P(3,`c-badge`,43),Ce(4),B(),Ce(5,`
              `),B(),Ce(6,`
            `)),a&2){let r=l.$implicit,o=l.$index,p=l.$count;w(),$(`disabled`,o===p-1),w(),Qn(`
                `,r,`
                `),w(),$(`color`,o===p-1?`secondary`:`primary`),w(),Pe(o+1)}}var R=class a{constructor(){this.formBuilder=h(Dte);this.breakpoints=[!0,`sm`,`md`,`lg`,`xl`,`xxl`];this.colors=[`primary`,`secondary`,`success`,`danger`,`warning`,`info`,`light`,`dark`];this.checkBoxes=this.formBuilder.group({one:!1,two:!1,three:!0,four:!0,five:{value:!1,disabled:!0}});this.sampleList=[`Cras justo odio`,`Dapibus ac facilisis in`,`Morbi leo risus`,`Porta ac consectetur ac`,`Vestibulum at eros`]}setValue(l){let r=this.checkBoxes.get(l)?.value,o=this.checkBoxes.getRawValue();o[l]=!r,this.checkBoxes.setValue(o)}logValue(){console.log(this.checkBoxes.value),this.checkBoxes.reset()}getValue(l){return this.checkBoxes.get(l)}static{this.ɵfac=function(r){return new(r||a)}}static{this.ɵcmp=A({type:a,selectors:[[`app-list-groups`]],decls:477,vars:3,consts:[[`xs`,`12`],[`href`,`components/list-group`,`title`,`List Group`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/list-group`],[`cListGroup`,``],[`href`,`components/list-group/#active-items`],[`href`,`components/list-group/#disabled-items`],[`href`,`components/list-group/#links-and-buttons`],[`href`,`components/list-group/#flush`],[`cListGroup`,``,`flush`,``],[`href`,`components/list-group/#contextual-classes`],[`cListGroup`,``,1,`mb-3`],[1,`text-body-secondary`,`small`,`mt-1`],[`href`,`components/list-group/#with-badges`],[`href`,`https://coreui.io/docs/utilities/flex/`],[`href`,`components/list-group/#custom-content`],[`cListGroupItem`,``,`href`,``,3,`active`],[1,`d-flex`,`w-100`,`justify-content-between`],[1,`mb-1`],[`cListGroupItem`,``,`href`,``],[1,`text-body-secondary`],[`href`,`components/list-group/#checkboxes-and-radios`],[`cForm`,``,3,`ngSubmit`,`formGroup`],[`cListGroup`,``,3,`flush`],[`cListGroupItem`,``,`type`,`button`,3,`click`],[`cFormCheckInput`,``,`formControlName`,`one`,`type`,`checkbox`],[`cFormCheckLabel`,``],[`cListGroupItem`,``,2,`cursor`,`pointer`],[`cFormCheckInput`,``,`formControlName`,`two`,`type`,`checkbox`],[1,`ms-1`],[`cListGroupItem`,``],[`cFormCheckInput`,``,`formControlName`,`three`,`type`,`checkbox`],[`cFormCheckInput`,``,`formControlName`,`four`,`type`,`checkbox`],[`cFormCheckInput`,``,`formControlName`,`five`,`type`,`checkbox`],[`cButton`,``,`type`,`submit`,1,`mt-3`],[`cListGroupItem`,``,3,`active`],[`cListGroupItem`,``,3,`disabled`],[`href`,``,`cListGroupItem`,``,3,`active`,`disabled`],[`cListGroup`,``,1,`mb-2`,3,`horizontal`],[`cListGroupItem`,``,3,`color`],[`cListGroupItem`,``,`href`,``,3,`color`],[`cListGroupItem`,``,1,`d-flex`,`justify-content-between`,`align-items-center`,3,`disabled`],[`shape`,`rounded-pill`,3,`color`]],template:function(r,o){r&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular List Group`),B(),Ce(12,` `),P(13,`small`),Ce(14,`Basic example`),B(),Ce(15,`
      `),B(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          The default list group is an unordered list with items and the proper
          CSS classes. Build upon it with the options that follow, or with your
          CSS as required.
        `),B(),Ce(21,`
        `),P(22,`app-docs-example`,4),Ce(23,`
          `),P(24,`ul`,5),Ce(25,`
            `),ti(26,W,4,1,null,null,ji),B(),Ce(28,`
        `),B(),Ce(29,`
      `),B(),Ce(30,`
    `),B(),Ce(31,`
  `),B(),Ce(32,`
  `),P(33,`c-col`,0),Ce(34,`
    `),P(35,`c-card`,2),Ce(36,`
      `),P(37,`c-card-header`),Ce(38,`
        `),P(39,`strong`),Ce(40,`Angular List Group`),B(),Ce(41,` `),P(42,`small`),Ce(43,`Active items`),B(),Ce(44,`
      `),B(),Ce(45,`
      `),P(46,`c-card-body`),Ce(47,`
        `),P(48,`p`,3),Ce(49,`
          Add `),P(50,`code`),Ce(51,`active`),B(),Ce(52,` boolean property to a
          `),P(53,`code`),Ce(54,`cListGroupItem`),B(),Ce(55,` to show the current active selection.
        `),B(),Ce(56,`
        `),P(57,`app-docs-example`,6),Ce(58,`
          `),P(59,`ul`,5),Ce(60,`
            `),ti(61,q,4,2,null,null,ji),B(),Ce(63,`
        `),B(),Ce(64,`
      `),B(),Ce(65,`
    `),B(),Ce(66,`
  `),B(),Ce(67,`
  `),P(68,`c-col`,0),Ce(69,`
    `),P(70,`c-card`,2),Ce(71,`
      `),P(72,`c-card-header`),Ce(73,`
        `),P(74,`strong`),Ce(75,`Angular List Group`),B(),Ce(76,` `),P(77,`small`),Ce(78,`Disabled items`),B(),Ce(79,`
      `),B(),Ce(80,`
      `),P(81,`c-card-body`),Ce(82,`
        `),P(83,`p`,3),Ce(84,`
          Add `),P(85,`code`),Ce(86,`disabled`),B(),Ce(87,` boolean property to a
          `),P(88,`code`),Ce(89,`cListGroupItem`),B(),Ce(90,` to make it appear disabled.
        `),B(),Ce(91,`
        `),P(92,`app-docs-example`,7),Ce(93,`
          `),P(94,`div`,5),Ce(95,`
            `),ti(96,O,4,2,null,null,ji),B(),Ce(98,`
        `),B(),Ce(99,`
      `),B(),Ce(100,`
    `),B(),Ce(101,`
  `),B(),Ce(102,`
  `),P(103,`c-col`,0),Ce(104,`
    `),P(105,`c-card`,2),Ce(106,`
      `),P(107,`c-card-header`),Ce(108,`
        `),P(109,`strong`),Ce(110,`Angular List Group`),B(),Ce(111,` `),P(112,`small`),Ce(113,`Links and buttons`),B(),Ce(114,`
      `),B(),Ce(115,`
      `),P(116,`c-card-body`),Ce(117,`
        `),P(118,`p`,3),Ce(119,`
          Use `),P(120,`code`),Ce(121,`<a>`),B(),Ce(122,`s or `),P(123,`code`),Ce(124,`<button>`),B(),Ce(125,`s to create
          `),P(126,`em`),Ce(127,`actionable`),B(),Ce(128,` list group items with hover, disabled, and active
          states with `),P(129,`code`),Ce(130,`a`),B(),Ce(131,` or `),P(132,`code`),Ce(133,`button`),B(),Ce(134,`. We
          separate these pseudo-classes to ensure list groups made of
          non-interactive elements (like `),P(135,`code`),Ce(136,`<li>`),B(),Ce(137,` or
          `),P(138,`code`),Ce(139,`<div>`),B(),Ce(140,`) don't provide a click or tap affordance.
        `),B(),Ce(141,`
        `),P(142,`app-docs-example`,8),Ce(143,`
          `),P(144,`div`,5),Ce(145,`
            `),ti(146,J,4,3,null,null,ji),B(),Ce(148,`
        `),B(),Ce(149,`
      `),B(),Ce(150,`
    `),B(),Ce(151,`
  `),B(),Ce(152,`
  `),P(153,`c-col`,0),Ce(154,`
    `),P(155,`c-card`,2),Ce(156,`
      `),P(157,`c-card-header`),Ce(158,`
        `),P(159,`strong`),Ce(160,`Angular List Group`),B(),Ce(161,` `),P(162,`small`),Ce(163,`Flush`),B(),Ce(164,`
      `),B(),Ce(165,`
      `),P(166,`c-card-body`),Ce(167,`
        `),P(168,`p`,3),Ce(169,`
          Add `),P(170,`code`),Ce(171,`flush`),B(),Ce(172,` boolean property to remove some borders and
          rounded corners to render list group items edge-to-edge in a parent
          container (e.g., cards).
        `),B(),Ce(173,`
        `),P(174,`app-docs-example`,9),Ce(175,`
          `),P(176,`ul`,10),Ce(177,`
            `),ti(178,K,4,1,null,null,ji),B(),Ce(180,`
        `),B(),Ce(181,`
      `),B(),Ce(182,`
    `),B(),Ce(183,`
  `),B(),Ce(184,`
  `),P(185,`c-col`,0),Ce(186,`
    `),P(187,`c-card`,2),Ce(188,`
      `),P(189,`c-card-header`),Ce(190,`
        `),P(191,`strong`),Ce(192,`Angular List Group`),B(),Ce(193,` `),P(194,`small`),Ce(195,`Horizontal`),B(),Ce(196,`
      `),B(),Ce(197,`
      `),P(198,`c-card-body`),Ce(199,`
        `),P(200,`p`,3),Ce(201,`
          Add `),P(202,`code`),Ce(203,`layout="horizontal"`),B(),Ce(204,` to change the layout of
          list group items from vertical to horizontal across all breakpoints. `),Re(205,`br`),Ce(206,`
          Alternatively, choose a responsive variant
          `),P(207,`code`),Ce(208,`[horizontal]="sm | md | lg | xl | xxl"`),B(),Ce(209,`
          to make a list group horizontal starting at that breakpoint's
          `),P(210,`code`),Ce(211,`min-width`),B(),Ce(212,`. `),Re(213,`br`),Ce(214,`
          Currently `),P(215,`strong`),Ce(216,`horizontal list groups cannot be combined with flush list groups.`),B(),Ce(217,`
        `),B(),Ce(218,`
        `),P(219,`app-docs-example`,9),Ce(220,`
          `),ti(221,Q,13,1,null,null,ji),B(),Ce(223,`
      `),B(),Ce(224,`
    `),B(),Ce(225,`
  `),B(),Ce(226,`
  `),P(227,`c-col`,0),Ce(228,`
    `),P(229,`c-card`,2),Ce(230,`
      `),P(231,`c-card-header`),Ce(232,`
        `),P(233,`strong`),Ce(234,`Angular List Group`),B(),Ce(235,` `),P(236,`small`),Ce(237,`Contextual classes`),B(),Ce(238,`
      `),B(),Ce(239,`
      `),P(240,`c-card-body`),Ce(241,`
        `),P(242,`p`,3),Ce(243,`
          Use contextual classes to style list items with a stateful background
          and color.
        `),B(),Ce(244,`
        `),P(245,`app-docs-example`,11),Ce(246,`
          `),P(247,`ul`,12),Ce(248,`
            `),ti(249,X,4,2,null,null,ji),B(),Ce(251,`
        `),B(),Ce(252,`
        `),P(253,`p`,13),Ce(254,`
          Contextual classes also work with `),P(255,`code`),Ce(256,`<a>`),B(),Ce(257,` or
          `),P(258,`code`),Ce(259,`<button>`),B(),Ce(260,`. Note the addition of the hover styles
          here not present in the previous example. Also supported is the
          `),P(261,`code`),Ce(262,`active`),B(),Ce(263,` state; apply it to indicate an active selection on
          a contextual list group item.
        `),B(),Ce(264,`
        `),P(265,`app-docs-example`,11),Ce(266,`
          `),P(267,`div`,5),Ce(268,`
            `),ti(269,Y,4,2,null,null,ji),B(),Ce(271,`
        `),B(),Ce(272,`
      `),B(),Ce(273,`
    `),B(),Ce(274,`
  `),B(),Ce(275,`
  `),P(276,`c-col`,0),Ce(277,`
    `),P(278,`c-card`,2),Ce(279,`
      `),P(280,`c-card-header`),Ce(281,`
        `),P(282,`strong`),Ce(283,`Angular List Group`),B(),Ce(284,` `),P(285,`small`),Ce(286,`With badges`),B(),Ce(287,`
      `),B(),Ce(288,`
      `),P(289,`c-card-body`),Ce(290,`
        `),P(291,`p`,3),Ce(292,`
          Add badges to any list group item to show unread counts, activity, and
          more.
        `),B(),Ce(293,`
        `),P(294,`app-docs-example`,14),Ce(295,`
          `),P(296,`div`,5),Ce(297,`
            `),ti(298,Z,7,4,null,null,ji),B(),Ce(300,`
        `),B(),Ce(301,`
      `),B(),Ce(302,`
    `),B(),Ce(303,`
  `),B(),Ce(304,`
  `),P(305,`c-col`,0),Ce(306,`
    `),P(307,`c-card`,2),Ce(308,`
      `),P(309,`c-card-header`),Ce(310,`
        `),P(311,`strong`),Ce(312,`Angular List Group`),B(),Ce(313,` `),P(314,`small`),Ce(315,`Custom content`),B(),Ce(316,`
      `),B(),Ce(317,`
      `),P(318,`c-card-body`),Ce(319,`
        `),P(320,`p`,3),Ce(321,`
          Add nearly any HTML within, even for linked list groups like the one
          below, with the help of
          `),P(322,`a`,15),Ce(323,`flexbox utilities`),B(),Ce(324,`.
        `),B(),Ce(325,`
        `),P(326,`app-docs-example`,16),Ce(327,`
          `),P(328,`div`,5),Ce(329,`
            `),P(330,`a`,17),Ce(331,`
              `),P(332,`div`,18),Ce(333,`
                `),P(334,`h5`,19),Ce(335,`List group item heading`),B(),Ce(336,`
                `),P(337,`small`),Ce(338,`3 days ago`),B(),Ce(339,`
              `),B(),Ce(340,`
              `),P(341,`p`,19),Ce(342,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),B(),Ce(343,`
              `),P(344,`small`),Ce(345,`Donec id elit non mi porta.`),B(),Ce(346,`
            `),B(),Ce(347,`
            `),P(348,`a`,20),Ce(349,`
              `),P(350,`div`,18),Ce(351,`
                `),P(352,`h5`,19),Ce(353,`List group item heading`),B(),Ce(354,`
                `),P(355,`small`,21),Ce(356,`3 days ago`),B(),Ce(357,`
              `),B(),Ce(358,`
              `),P(359,`p`,19),Ce(360,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),B(),Ce(361,`
              `),P(362,`small`,21),Ce(363,`Donec id elit non mi porta.`),B(),Ce(364,`
            `),B(),Ce(365,`
            `),P(366,`a`,20),Ce(367,`
              `),P(368,`div`,18),Ce(369,`
                `),P(370,`h5`,19),Ce(371,`List group item heading`),B(),Ce(372,`
                `),P(373,`small`,21),Ce(374,`3 days ago`),B(),Ce(375,`
              `),B(),Ce(376,`
              `),P(377,`p`,19),Ce(378,`
                Donec id elit non mi porta gravida at eget metus. Maecenas sed
                diam eget risus varius blandit.
              `),B(),Ce(379,`
              `),P(380,`small`,21),Ce(381,`Donec id elit non mi porta.`),B(),Ce(382,`
            `),B(),Ce(383,`
          `),B(),Ce(384,`
        `),B(),Ce(385,`
      `),B(),Ce(386,`
    `),B(),Ce(387,`
  `),B(),Ce(388,`
  `),P(389,`c-col`,0),Ce(390,`
    `),P(391,`c-card`,2),Ce(392,`
      `),P(393,`c-card-header`),Ce(394,`
        `),P(395,`strong`),Ce(396,`Angular List Group`),B(),Ce(397,` `),P(398,`small`),Ce(399,`Checkboxes and radios`),B(),Ce(400,`
      `),B(),Ce(401,`
      `),P(402,`c-card-body`),Ce(403,`
        `),P(404,`p`,3),Ce(405,`
          Place CoreUI's checkboxes and radios within list group items and
          customize as needed.
        `),B(),Ce(406,`
        `),P(407,`app-docs-example`,22),Ce(408,`
          `),P(409,`form`,23),ce(`ngSubmit`,function(){return o.logValue()}),Ce(410,`
            `),P(411,`ul`,24),Ce(412,`
              `),P(413,`button`,25),ce(`click`,function(){return o.setValue(`one`)}),Ce(414,`
                `),P(415,`c-form-check`),Ce(416,`
                  `),P(417,`input`,26),X1(),B(),Ce(418,`
                  `),P(419,`label`,27),Ce(420,`Cras justo odio`),B(),Ce(421,`
                `),B(),Ce(422,`
              `),B(),Ce(423,`
              `),P(424,`label`,28),Ce(425,`
                `),P(426,`c-form-check`),Ce(427,`
                  `),P(428,`input`,29),X1(),B(),Ce(429,`
                  `),P(430,`span`,30),Ce(431,`Dapibus ac facilisis in`),B(),Ce(432,`
                `),B(),Ce(433,`
              `),B(),Ce(434,`
              `),P(435,`li`,31),Ce(436,`
                `),P(437,`c-form-check`),Ce(438,`
                  `),P(439,`input`,32),X1(),B(),Ce(440,`
                  `),P(441,`label`,27),Ce(442,`Morbi leo risus`),B(),Ce(443,`
                `),B(),Ce(444,`
              `),B(),Ce(445,`
              `),P(446,`li`,31),Ce(447,`
                `),P(448,`c-form-check`),Ce(449,`
                  `),P(450,`input`,33),X1(),B(),Ce(451,`
                  `),P(452,`label`,27),Ce(453,`Orta ac consectetur ac`),B(),Ce(454,`
                `),B(),Ce(455,`
              `),B(),Ce(456,`
              `),P(457,`li`,31),Ce(458,`
                `),P(459,`c-form-check`),Ce(460,`
                  `),P(461,`input`,34),X1(),B(),Ce(462,`
                  `),P(463,`label`,27),Ce(464,`Vestibulum at eros`),B(),Ce(465,`
                `),B(),Ce(466,`
              `),B(),Ce(467,`
            `),B(),Ce(468,`
            `),P(469,`button`,35),Ce(470,`Submit`),B(),Ce(471,`
          `),B(),Ce(472,`
        `),B(),Ce(473,`
      `),B(),Ce(474,`
    `),B(),Ce(475,`
  `),B(),Ce(476,`
`),B()),r&2&&(w(26),ni(o.sampleList),w(35),ni(o.sampleList),w(35),ni(o.sampleList),w(50),ni(o.sampleList),w(32),ni(o.sampleList),w(43),ni(o.breakpoints),w(28),ni(o.colors),w(20),ni(o.colors),w(29),ni(o.sampleList),w(32),$(`active`,!0),w(79),$(`formGroup`,o.checkBoxes),w(2),$(`flush`,!0),w(6),eF(),w(11),eF(),w(11),eF(),w(11),eF(),w(11),eF())},dependencies:[Ele,kU,Za,pU,Xa,E,Rle,Ole,Wae,Mte,yte,oH,pte,hte,jH,WH,gle,mle,yle,dx,lU,c],encapsulation:2})}};export{R as ListGroupsComponent};