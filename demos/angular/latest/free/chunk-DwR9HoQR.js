import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{$t as S,Bn as aF,Ca as l,Er as h,F as G,It as Ote,Jr as lle,Mr as iA,Mt as Oe,Ni as t2,On as ZH,P as Fte,Qr as mU,Rt as PN,St as Nle,Vi as ue,Zi as vx,_ as DU,_i as pH,an as Tle,c as Ate,ca as xle,ct as L,i as A,k as F,kn as Za,li as oF,ln as UU,mn as WH,nn as Ste,pa as ye,pn as Vle,ra as wte,t as $,vn as Xa}from"./main-LBLQAUVY.js";var H=class p{constructor(){this.formBuilder=h(Ote);this.formGroup=this.formBuilder.group({flexRadioGroup:this.formBuilder.group({flexRadioDefault:this.formBuilder.control(`two`)}),flexRadioGroupDisabled:this.formBuilder.group({flexRadioDefault:this.formBuilder.control({value:`two`,disabled:!0})}),flexCheckGroup:this.formBuilder.group({checkOne:[!1],checkTwo:[!0]}),flexCheckGroupDisabled:this.formBuilder.group({checkThree:[{value:!1,disabled:!0}],checkFour:[{value:!0,disabled:!0}]}),btnCheckGroup:this.formBuilder.group({checkbox1:[!0],checkbox2:[!1],checkbox3:[{value:!1,disabled:!0}]}),btnRadioGroup:this.formBuilder.group({radio1:this.formBuilder.control({value:`Radio2`})})})}setCheckBoxValue(s){let d=this.formGroup.controls.btnCheckGroup,r=d.get(s)?.value,c=l({},d.value);c[s]=!r,d.patchValue(c)}setRadioValue(s){this.formGroup.controls.btnRadioGroup.setValue({radio1:s})}static{this.ɵfac=function(d){return new(d||p)}}static{this.ɵcmp=A({type:p,selectors:[[`app-checks-radios`]],decls:594,vars:10,consts:[[`href`,`forms/checks-radios`,`title`,`Check & Radios`],[`cForm`,``,3,`formGroup`],[`xs`,`12`],[1,`mb-4`],[`href`,`forms/checks-radios`],[`formGroupName`,`flexCheckGroup`],[`cFormCheckInput`,``,`formControlName`,`checkOne`,`id`,`checkOne`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkOne`],[`cFormCheckInput`,``,`formControlName`,`checkTwo`,`id`,`checkTwo`,`type`,`checkbox`,3,`checked`],[`cFormCheckLabel`,``,`for`,`checkTwo`],[1,`text-body-secondary`,`small`],[`href`,`forms/checks-radios#disabled`],[`formGroupName`,`flexCheckGroupDisabled`],[`cFormCheckInput`,``,`formControlName`,`checkThree`,`id`,`checkThree`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkThree`],[`cFormCheckInput`,``,`formControlName`,`checkFour`,`id`,`checkFour`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkFour`],[`href`,`forms/checks-radios#radios`],[`formGroupName`,`flexRadioGroup`],[`cFormCheckInput`,``,`formControlName`,`flexRadioDefault`,`type`,`radio`,`value`,`one`],[`cFormCheckLabel`,``],[`cFormCheckInput`,``,`formControlName`,`flexRadioDefault`,`type`,`radio`,`value`,`two`],[`href`,`forms/checks-radios#disabled-1`],[`formGroupName`,`flexRadioGroupDisabled`],[`href`,`forms/checks-radios#switches`],[3,`switch`],[`cFormCheckInput`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`checked`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`disabled`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`checked`,``,`disabled`,``,`type`,`checkbox`],[`href`,`forms/checks-radios#sizes`],[`sizing`,`lg`,`switch`,``],[`sizing`,`xl`,`switch`,``],[`href`,`forms/checks-radios#default-stacked`],[`cFormCheckInput`,``,`id`,`stackOne`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`stackOne`],[`cFormCheckInput`,``,`disabled`,``,`id`,`stackTwo`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`stackTwo`],[`cFormCheckInput`,``,`checked`,``,`id`,`radioStack1`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack1`],[`cFormCheckInput`,``,`id`,`radioStack2`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`radioStack3`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack3`],[`href`,`forms/checks-radios#inline`],[3,`inline`],[`cFormCheckInput`,``,`id`,`inline1`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline1`],[`inline`,``],[`cFormCheckInput`,``,`id`,`inline2`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`inline3`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline3`],[`cFormCheckInput`,``,`checked`,``,`id`,`radioinline1`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline1`],[`cFormCheckInput`,``,`id`,`radioinline2`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`radioinline3`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline3`],[`href`,`forms/checks-radios#without-labels`],[`cFormCheckInput`,``,`id`,`nolabelCheck`,`name`,`nolabelCheck`,`type`,`checkbox`],[`cFormCheckInput`,``,`id`,`nolabelRadio`,`name`,`nolabelRadio`,`type`,`radio`],[`href`,`forms/checks-radios#toggle-buttons`],[`formGroupName`,`btnCheckGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[`formGroupName`,`btnRadioGroup`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`id`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio1`,`variant`,`ghost`,3,`click`],[`formControlName`,`radio1`,`id`,`radio2`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio2`,`variant`,`ghost`,3,`click`],[`formControlName`,`radio1`,`id`,`radio3`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio3`,`variant`,`ghost`,3,`click`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio1o`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`for`,`radio1o`,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio2o`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`color`,`success`,`for`,`radio2o`,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio3o`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`cButton`,``,`color`,`secondary`,`for`,`radio3o`,`variant`,`outline`,3,`click`]],template:function(d,r){d&1&&(F(0,`c-row`),ye(1,`
  `),Oe(2,`app-docs-components`,0),ye(3,`
  `),F(4,`form`,1),ye(5,`
    `),F(6,`c-col`,2),ye(7,`
      `),F(8,`c-card`,3),ye(9,`
        `),F(10,`c-card-header`),ye(11,`
          `),F(12,`strong`),ye(13,`Angular Checkbox`),L(),ye(14,`
        `),L(),ye(15,`
        `),F(16,`c-card-body`),ye(17,`
          `),F(18,`app-docs-example`,4),ye(19,`
            `),F(20,`div`,5),ye(21,`
              `),F(22,`c-form-check`),ye(23,`
                `),F(24,`input`,6),oF(),L(),ye(25,`
                `),F(26,`label`,7),ye(27,`Default checkbox`),L(),ye(28,`
              `),L(),ye(29,`
              `),F(30,`c-form-check`),ye(31,`
                `),F(32,`input`,8),oF(),L(),ye(33,`
                `),F(34,`label`,9),ye(35,`Checked checkbox`),L(),ye(36,`
              `),L(),ye(37,`
            `),L(),ye(38,`
          `),L(),ye(39,`
        `),L(),ye(40,`
      `),L(),ye(41,`
    `),L(),ye(42,`
    `),F(43,`c-col`,2),ye(44,`
      `),F(45,`c-card`,3),ye(46,`
        `),F(47,`c-card-header`),ye(48,`
          `),F(49,`strong`),ye(50,`Angular Checkbox`),L(),ye(51,` `),F(52,`small`),ye(53,`Disabled`),L(),ye(54,`
        `),L(),ye(55,`
        `),F(56,`c-card-body`),ye(57,`
          `),F(58,`p`,10),ye(59,`
            Add the `),F(60,`code`),ye(61,`disabled`),L(),ye(62,` attribute and the associated `),F(63,`code`),ye(64,`<label>`),L(),ye(65,`s
            are automatically styled to match with a lighter color to help indicate the
            input's state.
          `),L(),ye(66,`
          `),F(67,`app-docs-example`,11),ye(68,`
            `),F(69,`div`,12),ye(70,`
              `),F(71,`c-form-check`),ye(72,`
                `),F(73,`input`,13),oF(),L(),ye(74,`
                `),F(75,`label`,14),ye(76,`Disabled checkbox`),L(),ye(77,`
              `),L(),ye(78,`
              `),F(79,`c-form-check`),ye(80,`
                `),F(81,`input`,15),oF(),L(),ye(82,`
                `),F(83,`label`,16),ye(84,`Disabled checked checkbox`),L(),ye(85,`
              `),L(),ye(86,`
            `),L(),ye(87,`
          `),L(),ye(88,`
        `),L(),ye(89,`
      `),L(),ye(90,`
    `),L(),ye(91,`
    `),F(92,`c-col`,2),ye(93,`
      `),F(94,`c-card`,3),ye(95,`
        `),F(96,`c-card-header`),ye(97,`
          `),F(98,`strong`),ye(99,`Angular Radio`),L(),ye(100,`
        `),L(),ye(101,`
        `),F(102,`c-card-body`),ye(103,`
          `),F(104,`app-docs-example`,17),ye(105,`
            `),F(106,`div`,18),ye(107,`
              `),F(108,`c-form-check`),ye(109,`
                `),F(110,`input`,19),oF(),L(),ye(111,`
                `),F(112,`label`,20),ye(113,`Default radio`),L(),ye(114,`
              `),L(),ye(115,`
              `),F(116,`c-form-check`),ye(117,`
                `),F(118,`input`,21),oF(),L(),ye(119,`
                `),F(120,`label`,20),ye(121,`Checked radio`),L(),ye(122,`
              `),L(),ye(123,`
            `),L(),ye(124,`
          `),L(),ye(125,`
        `),L(),ye(126,`
      `),L(),ye(127,`
    `),L(),ye(128,`
    `),F(129,`c-col`,2),ye(130,`
      `),F(131,`c-card`,3),ye(132,`
        `),F(133,`c-card-header`),ye(134,`
          `),F(135,`strong`),ye(136,`Angular Radio`),L(),ye(137,` `),F(138,`small`),ye(139,`Disabled`),L(),ye(140,`
        `),L(),ye(141,`
        `),F(142,`c-card-body`),ye(143,`
          `),F(144,`p`,10),ye(145,`
            Add the `),F(146,`code`),ye(147,`disabled`),L(),ye(148,` attribute and the associated `),F(149,`code`),ye(150,`<label>`),L(),ye(151,`s
            are automatically styled to match with a lighter color to help indicate the
            input's state.
          `),L(),ye(152,`
          `),F(153,`app-docs-example`,22),ye(154,`
            `),F(155,`div`,23),ye(156,`
              `),F(157,`c-form-check`),ye(158,`
                `),F(159,`input`,19),oF(),L(),ye(160,`
                `),F(161,`label`,20),ye(162,`Default radio`),L(),ye(163,`
              `),L(),ye(164,`
              `),F(165,`c-form-check`),ye(166,`
                `),F(167,`input`,21),oF(),L(),ye(168,`
                `),F(169,`label`,20),ye(170,`Checked radio`),L(),ye(171,`
              `),L(),ye(172,`
            `),L(),ye(173,`
          `),L(),ye(174,`
        `),L(),ye(175,`
      `),L(),ye(176,`
    `),L(),ye(177,`
    `),F(178,`c-col`,2),ye(179,`
      `),F(180,`c-card`,3),ye(181,`
        `),F(182,`c-card-header`),ye(183,`
          `),F(184,`strong`),ye(185,`Angular Switches`),L(),ye(186,`
        `),L(),ye(187,`
        `),F(188,`c-card-body`),ye(189,`
          `),F(190,`p`,10),ye(191,`
            A switch has the markup of a custom checkbox but uses the `),F(192,`code`),ye(193,`switch`),L(),ye(194,` boolean
            properly to render a toggle switch. Switches also support the `),F(195,`code`),ye(196,`disabled`),L(),ye(197,`
            attribute.
          `),L(),ye(198,`
          `),F(199,`app-docs-example`,24),ye(200,`
            `),F(201,`c-form-check`,25),ye(202,`
              `),Oe(203,`input`,26),ye(204,`
              `),F(205,`label`,20),ye(206,`Default switch checkbox input`),L(),ye(207,`
            `),L(),ye(208,`
            `),F(209,`c-form-check`,25),ye(210,`
              `),Oe(211,`input`,27),ye(212,`
              `),F(213,`label`,20),ye(214,`Checked switch checkbox input`),L(),ye(215,`
            `),L(),ye(216,`
            `),F(217,`c-form-check`,25),ye(218,`
              `),Oe(219,`input`,28),ye(220,`
              `),F(221,`label`,20),ye(222,`Default switch checkbox input`),L(),ye(223,`
            `),L(),ye(224,`
            `),F(225,`c-form-check`,25),ye(226,`
              `),Oe(227,`input`,29),ye(228,`
              `),F(229,`label`,20),ye(230,`Checked switch checkbox input`),L(),ye(231,`
            `),L(),ye(232,`
          `),L(),ye(233,`
        `),L(),ye(234,`
      `),L(),ye(235,`
    `),L(),ye(236,`
    `),F(237,`c-col`,2),ye(238,`
      `),F(239,`c-card`,3),ye(240,`
        `),F(241,`c-card-header`),ye(242,`
          `),F(243,`strong`),ye(244,`Angular Switches`),L(),ye(245,` `),F(246,`small`),ye(247,`Sizes`),L(),ye(248,`
        `),L(),ye(249,`
        `),F(250,`c-card-body`),ye(251,`
          `),F(252,`app-docs-example`,30),ye(253,`
            `),F(254,`c-form-check`,25),ye(255,`
              `),Oe(256,`input`,26),ye(257,`
              `),F(258,`label`,20),ye(259,`Default switch checkbox input`),L(),ye(260,`
            `),L(),ye(261,`
            `),F(262,`c-form-check`,31),ye(263,`
              `),Oe(264,`input`,26),ye(265,`
              `),F(266,`label`,20),ye(267,`Large switch checkbox input`),L(),ye(268,`
            `),L(),ye(269,`
            `),F(270,`c-form-check`,32),ye(271,`
              `),Oe(272,`input`,27),ye(273,`
              `),F(274,`label`,20),ye(275,`Extra large switch checkbox input`),L(),ye(276,`
            `),L(),ye(277,`
          `),L(),ye(278,`
        `),L(),ye(279,`
      `),L(),ye(280,`
    `),L(),ye(281,`
    `),F(282,`c-col`,2),ye(283,`
      `),F(284,`c-card`,3),ye(285,`
        `),F(286,`c-card-header`),ye(287,`
          `),F(288,`strong`),ye(289,`Angular Checks and Radios`),L(),ye(290,` `),F(291,`small`),ye(292,`Default layout (stacked)`),L(),ye(293,`
        `),L(),ye(294,`
        `),F(295,`c-card-body`),ye(296,`
          `),F(297,`p`,10),ye(298,`
            By default, any number of checkboxes and radios that are immediate sibling will be
            vertically stacked and appropriately spaced.
          `),L(),ye(299,`
          `),F(300,`app-docs-example`,33),ye(301,`
            `),F(302,`c-form-check`),ye(303,`
              `),Oe(304,`input`,34),ye(305,`
              `),F(306,`label`,35),ye(307,`Default checkbox`),L(),ye(308,`
            `),L(),ye(309,`
            `),F(310,`c-form-check`),ye(311,`
              `),Oe(312,`input`,36),ye(313,`
              `),F(314,`label`,37),ye(315,`Disabled checkbox`),L(),ye(316,`
            `),L(),ye(317,`
          `),L(),ye(318,`
          `),F(319,`app-docs-example`,33),ye(320,`
            `),F(321,`c-form-check`),ye(322,`
              `),Oe(323,`input`,38),ye(324,`
              `),F(325,`label`,39),ye(326,`Default radio`),L(),ye(327,`
            `),L(),ye(328,`
            `),F(329,`c-form-check`),ye(330,`
              `),Oe(331,`input`,40),ye(332,`
              `),F(333,`label`,41),ye(334,`Second radio`),L(),ye(335,`
            `),L(),ye(336,`
            `),F(337,`c-form-check`),ye(338,`
              `),Oe(339,`input`,42),ye(340,`
              `),F(341,`label`,43),ye(342,`Disabled radio`),L(),ye(343,`
            `),L(),ye(344,`
          `),L(),ye(345,`
        `),L(),ye(346,`
      `),L(),ye(347,`
    `),L(),ye(348,`
    `),F(349,`c-col`,2),ye(350,`
      `),F(351,`c-card`,3),ye(352,`
        `),F(353,`c-card-header`),ye(354,`
          `),F(355,`strong`),ye(356,`Angular Checks and Radios`),L(),ye(357,` `),F(358,`small`),ye(359,`Inline`),L(),ye(360,`
        `),L(),ye(361,`
        `),F(362,`c-card-body`),ye(363,`
          `),F(364,`p`,10),ye(365,`
            Group checkboxes or radios on the same horizontal row by adding `),F(366,`code`),ye(367,`inline`),L(),ye(368,`
            boolean property to any `),F(369,`code`),ye(370,`<c-form-check>`),L(),ye(371,`.
          `),L(),ye(372,`
          `),F(373,`app-docs-example`,44),ye(374,`
            `),F(375,`c-form-check`,45),ye(376,`
              `),Oe(377,`input`,46),ye(378,`
              `),F(379,`label`,47),ye(380,`1`),L(),ye(381,`
            `),L(),ye(382,`
            `),F(383,`c-form-check`,48),ye(384,`
              `),Oe(385,`input`,49),ye(386,`
              `),F(387,`label`,50),ye(388,`2`),L(),ye(389,`
            `),L(),ye(390,`
            `),F(391,`c-form-check`,48),ye(392,`
              `),Oe(393,`input`,51),ye(394,`
              `),F(395,`label`,52),ye(396,`3 (disabled)`),L(),ye(397,`
            `),L(),ye(398,`

          `),L(),ye(399,`
          `),F(400,`app-docs-example`,44),ye(401,`
            `),F(402,`c-form-check`,48),ye(403,`
              `),Oe(404,`input`,53),ye(405,`
              `),F(406,`label`,54),ye(407,`1`),L(),ye(408,`
            `),L(),ye(409,`
            `),F(410,`c-form-check`,48),ye(411,`
              `),Oe(412,`input`,55),ye(413,`
              `),F(414,`label`,56),ye(415,`2`),L(),ye(416,`
            `),L(),ye(417,`
            `),F(418,`c-form-check`,48),ye(419,`
              `),Oe(420,`input`,57),ye(421,`
              `),F(422,`label`,58),ye(423,`3 (disabled)`),L(),ye(424,`
            `),L(),ye(425,`
          `),L(),ye(426,`
        `),L(),ye(427,`
      `),L(),ye(428,`
    `),L(),ye(429,`
    `),F(430,`c-col`,2),ye(431,`
      `),F(432,`c-card`,3),ye(433,`
        `),F(434,`c-card-header`),ye(435,`
          `),F(436,`strong`),ye(437,`Angular Checks and Radios`),L(),ye(438,` `),F(439,`small`),ye(440,`Without labels`),L(),ye(441,`
        `),L(),ye(442,`
        `),F(443,`c-card-body`),ye(444,`
          `),F(445,`p`,10),ye(446,`
            Remember to still provide some form of accessible name for assistive technologies (for
            instance, using `),F(447,`code`),ye(448,`aria-label`),L(),ye(449,`).
          `),L(),ye(450,`
          `),F(451,`app-docs-example`,59),ye(452,`
            `),F(453,`div`),ye(454,`
              `),Oe(455,`input`,60),ye(456,`
            `),L(),ye(457,`
            `),F(458,`div`),ye(459,`
              `),Oe(460,`input`,61),ye(461,`
            `),L(),ye(462,`
          `),L(),ye(463,`
        `),L(),ye(464,`
      `),L(),ye(465,`
    `),L(),ye(466,`
    `),F(467,`c-col`,2),ye(468,`
      `),F(469,`c-card`,3),ye(470,`
        `),F(471,`c-card-header`),ye(472,`
          `),F(473,`strong`),ye(474,`Toggle buttons`),L(),ye(475,`
        `),L(),ye(476,`
        `),F(477,`c-card-body`),ye(478,`
          `),F(479,`p`,10),ye(480,`
            Create button-like checkboxes and radio buttons by using `),F(481,`code`),ye(482,`button`),L(),ye(483,` boolean
            property on the `),F(484,`code`),ye(485,`<CFormCheck>`),L(),ye(486,` component. These toggle buttons can
            further be grouped in a button group if needed.
          `),L(),ye(487,`
          `),F(488,`app-docs-example`,62),ye(489,`
            `),F(490,`div`,63),ye(491,`
              `),F(492,`c-button-group`,64),ye(493,`
                `),F(494,`input`,65),oF(),L(),ye(495,`
                `),F(496,`label`,66),ue(`click`,function(){return r.setCheckBoxValue(`checkbox1`)}),ye(497,`Checkbox 1`),L(),ye(498,`

                `),F(499,`input`,67),oF(),L(),ye(500,`
                `),F(501,`label`,66),ue(`click`,function(){return r.setCheckBoxValue(`checkbox2`)}),ye(502,`Checkbox 2`),L(),ye(503,`

                `),F(504,`input`,68),oF(),L(),ye(505,`
                `),F(506,`label`,66),ue(`click`,function(){return r.setCheckBoxValue(`checkbox3`)}),ye(507,`Disabled 3`),L(),ye(508,`
              `),L(),ye(509,`
            `),L(),ye(510,`
          `),L(),ye(511,`
          `),F(512,`app-docs-example`),ye(513,`
            `),F(514,`div`,69),ye(515,`
              `),F(516,`c-button-group`,70),ye(517,`
                `),F(518,`input`,71),oF(),L(),ye(519,`
                `),F(520,`label`,72),ue(`click`,function(){return r.setRadioValue(`Radio1`)}),ye(521,`Radio 1`),L(),ye(522,`

                `),F(523,`input`,73),oF(),L(),ye(524,`
                `),F(525,`label`,74),ue(`click`,function(){return r.setRadioValue(`Radio2`)}),ye(526,`Radio 2`),L(),ye(527,`
                `),F(528,`input`,75),oF(),L(),ye(529,`
                `),F(530,`label`,76),ue(`click`,function(){return r.setRadioValue(`Radio3`)}),ye(531,`Radio3`),L(),ye(532,`
              `),L(),ye(533,`
            `),L(),ye(534,`
          `),L(),ye(535,`
          `),F(536,`h5`),ye(537,`Outlined styles`),L(),ye(538,`
          `),F(539,`p`,10),ye(540,`
            Different variants of button, such at the various outlined styles, are supported.
          `),L(),ye(541,`
          `),F(542,`app-docs-example`,62),ye(543,`
            `),F(544,`div`,63),ye(545,`
              `),F(546,`c-button-group`,64),ye(547,`
                `),F(548,`input`,65),oF(),L(),ye(549,`
                `),F(550,`label`,77),ue(`click`,function(){return r.setCheckBoxValue(`checkbox1`)}),ye(551,`Checkbox 1`),L(),ye(552,`

                `),F(553,`input`,67),oF(),L(),ye(554,`
                `),F(555,`label`,77),ue(`click`,function(){return r.setCheckBoxValue(`checkbox2`)}),ye(556,`Checkbox 2`),L(),ye(557,`

                `),F(558,`input`,68),oF(),L(),ye(559,`
                `),F(560,`label`,77),ue(`click`,function(){return r.setCheckBoxValue(`checkbox3`)}),ye(561,`Disabled
                  3`),L(),ye(562,`
              `),L(),ye(563,`
            `),L(),ye(564,`
          `),L(),ye(565,`
          `),F(566,`app-docs-example`),ye(567,`
            `),F(568,`div`,69),ye(569,`
              `),F(570,`c-button-group`,70),ye(571,`
                `),F(572,`input`,78),oF(),L(),ye(573,`
                `),F(574,`label`,79),ue(`click`,function(){return r.setRadioValue(`Radio1`)}),ye(575,`Radio 1`),L(),ye(576,`

                `),F(577,`input`,80),oF(),L(),ye(578,`
                `),F(579,`label`,81),ue(`click`,function(){return r.setRadioValue(`Radio2`)}),ye(580,`Radio 2`),L(),ye(581,`

                `),F(582,`input`,82),oF(),L(),ye(583,`
                `),F(584,`label`,83),ue(`click`,function(){return r.setRadioValue(`Radio3`)}),ye(585,`Radio3`),L(),ye(586,`
              `),L(),ye(587,`
            `),L(),ye(588,`
          `),L(),ye(589,`
        `),L(),ye(590,`
      `),L(),ye(591,`
    `),L(),ye(592,`
  `),L(),ye(593,`
`),L()),d&2&&(S(4),$(`formGroup`,r.formGroup),S(20),aF(),S(8),$(`checked`,!0),aF(),S(41),aF(),S(8),aF(),S(29),aF(),S(8),aF(),S(41),aF(),S(8),aF(),S(34),$(`switch`,!0),S(8),$(`switch`,!0),S(8),$(`switch`,!0),S(8),$(`switch`,!0),S(29),$(`switch`,!0),S(121),$(`inline`,!0),S(119),aF(),S(5),aF(),S(5),aF(),S(14),aF(),S(5),aF(),S(5),G(`disabled`,!0),aF(),S(20),aF(),S(5),aF(),S(5),aF(),S(14),aF(),S(5),aF(),S(5),G(`disabled`,!0),aF())},dependencies:[Vle,Fte,Ate,PN,pH,ZH,Ste,wte,WH,t2,iA,Tle,UU,Za,DU,Xa,E,Nle,xle,vx,lle,mU,c],encapsulation:2})}};export{H as ChecksRadiosComponent};