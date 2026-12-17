import"./chunk-tSvBUe9U.js";import"./chunk-Ce1ZhDuZ.js";import{t as $}from"./chunk-CzpH0kqc.js";import{t as c}from"./chunk-B7t_lKdF.js";import{Ai as Mm,D as Fr,Dt as WE,Eo as xC,F as I1,Ft as YS,Ia as hu,Jt as bl,K as KC,Mi as Nm,On as ju,Ot as Wu,P as Hy,Po as l,Ri as Pb,Tr as zu,W as K0,Ya as lw,bt as U2,ci as Cm,dn as eo,ir as t1,it as O2,k as GE,l as AM,lr as v2,oa as Ww,ot as P2,po as qw,qa as ls,ut as QC,va as b,vr as xo,z as Io,zi as Pm}from"./main-I222MYF3.js";var H=class p{constructor(){this.formBuilder=b(WE);this.formGroup=this.formBuilder.group({flexRadioGroup:this.formBuilder.group({flexRadioDefault:this.formBuilder.control(`two`)}),flexRadioGroupDisabled:this.formBuilder.group({flexRadioDefault:this.formBuilder.control({value:`two`,disabled:!0})}),flexCheckGroup:this.formBuilder.group({checkOne:[!1],checkTwo:[!0]}),flexCheckGroupDisabled:this.formBuilder.group({checkThree:[{value:!1,disabled:!0}],checkFour:[{value:!0,disabled:!0}]}),btnCheckGroup:this.formBuilder.group({checkbox1:[!0],checkbox2:[!1],checkbox3:[{value:!1,disabled:!0}]}),btnRadioGroup:this.formBuilder.group({radio1:this.formBuilder.control({value:`Radio2`})})})}setCheckBoxValue(s){let d=this.formGroup.controls.btnCheckGroup,r=d.get(s)?.value,c=l({},d.value);c[s]=!r,d.patchValue(c)}setRadioValue(s){this.formGroup.controls.btnRadioGroup.setValue({radio1:s})}static{this.ɵfac=function(d){return new(d||p)}}static{this.ɵcmp=Pb({type:p,selectors:[[`app-checks-radios`]],decls:594,vars:10,consts:[[`href`,`forms/checks-radios`,`title`,`Check & Radios`],[`cForm`,``,3,`formGroup`],[`xs`,`12`],[1,`mb-4`],[`href`,`forms/checks-radios`],[`formGroupName`,`flexCheckGroup`],[`cFormCheckInput`,``,`formControlName`,`checkOne`,`id`,`checkOne`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkOne`],[`cFormCheckInput`,``,`formControlName`,`checkTwo`,`id`,`checkTwo`,`type`,`checkbox`,3,`checked`],[`cFormCheckLabel`,``,`for`,`checkTwo`],[1,`text-body-secondary`,`small`],[`href`,`forms/checks-radios#disabled`],[`formGroupName`,`flexCheckGroupDisabled`],[`cFormCheckInput`,``,`formControlName`,`checkThree`,`id`,`checkThree`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkThree`],[`cFormCheckInput`,``,`formControlName`,`checkFour`,`id`,`checkFour`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkFour`],[`href`,`forms/checks-radios#radios`],[`formGroupName`,`flexRadioGroup`],[`cFormCheckInput`,``,`formControlName`,`flexRadioDefault`,`type`,`radio`,`value`,`one`],[`cFormCheckLabel`,``],[`cFormCheckInput`,``,`formControlName`,`flexRadioDefault`,`type`,`radio`,`value`,`two`],[`href`,`forms/checks-radios#disabled-1`],[`formGroupName`,`flexRadioGroupDisabled`],[`href`,`forms/checks-radios#switches`],[3,`switch`],[`cFormCheckInput`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`checked`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`disabled`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`checked`,``,`disabled`,``,`type`,`checkbox`],[`href`,`forms/checks-radios#sizes`],[`sizing`,`lg`,`switch`,``],[`sizing`,`xl`,`switch`,``],[`href`,`forms/checks-radios#default-stacked`],[`cFormCheckInput`,``,`id`,`stackOne`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`stackOne`],[`cFormCheckInput`,``,`disabled`,``,`id`,`stackTwo`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`stackTwo`],[`cFormCheckInput`,``,`checked`,``,`id`,`radioStack1`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack1`],[`cFormCheckInput`,``,`id`,`radioStack2`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`radioStack3`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack3`],[`href`,`forms/checks-radios#inline`],[3,`inline`],[`cFormCheckInput`,``,`id`,`inline1`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline1`],[`inline`,``],[`cFormCheckInput`,``,`id`,`inline2`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`inline3`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline3`],[`cFormCheckInput`,``,`checked`,``,`id`,`radioinline1`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline1`],[`cFormCheckInput`,``,`id`,`radioinline2`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`radioinline3`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline3`],[`href`,`forms/checks-radios#without-labels`],[`cFormCheckInput`,``,`id`,`nolabelCheck`,`name`,`nolabelCheck`,`type`,`checkbox`],[`cFormCheckInput`,``,`id`,`nolabelRadio`,`name`,`nolabelRadio`,`type`,`radio`],[`href`,`forms/checks-radios#toggle-buttons`],[`formGroupName`,`btnCheckGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[`formGroupName`,`btnRadioGroup`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`id`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio1`,`variant`,`ghost`,3,`click`],[`formControlName`,`radio1`,`id`,`radio2`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio2`,`variant`,`ghost`,3,`click`],[`formControlName`,`radio1`,`id`,`radio3`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio3`,`variant`,`ghost`,3,`click`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio1o`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`for`,`radio1o`,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio2o`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`color`,`success`,`for`,`radio2o`,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio3o`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`cButton`,``,`color`,`secondary`,`for`,`radio3o`,`variant`,`outline`,3,`click`]],template:function(d,r){d&1&&(ls(0,`c-row`),xC(1,`
  `),Nm(2,`app-docs-components`,0),xC(3,`
  `),ls(4,`form`,1),xC(5,`
    `),ls(6,`c-col`,2),xC(7,`
      `),ls(8,`c-card`,3),xC(9,`
        `),ls(10,`c-card-header`),xC(11,`
          `),ls(12,`strong`),xC(13,`Angular Checkbox`),hu(),xC(14,`
        `),hu(),xC(15,`
        `),ls(16,`c-card-body`),xC(17,`
          `),ls(18,`app-docs-example`,4),xC(19,`
            `),ls(20,`div`,5),xC(21,`
              `),ls(22,`c-form-check`),xC(23,`
                `),ls(24,`input`,6),Ww(),hu(),xC(25,`
                `),ls(26,`label`,7),xC(27,`Default checkbox`),hu(),xC(28,`
              `),hu(),xC(29,`
              `),ls(30,`c-form-check`),xC(31,`
                `),ls(32,`input`,8),Ww(),hu(),xC(33,`
                `),ls(34,`label`,9),xC(35,`Checked checkbox`),hu(),xC(36,`
              `),hu(),xC(37,`
            `),hu(),xC(38,`
          `),hu(),xC(39,`
        `),hu(),xC(40,`
      `),hu(),xC(41,`
    `),hu(),xC(42,`
    `),ls(43,`c-col`,2),xC(44,`
      `),ls(45,`c-card`,3),xC(46,`
        `),ls(47,`c-card-header`),xC(48,`
          `),ls(49,`strong`),xC(50,`Angular Checkbox`),hu(),xC(51,` `),ls(52,`small`),xC(53,`Disabled`),hu(),xC(54,`
        `),hu(),xC(55,`
        `),ls(56,`c-card-body`),xC(57,`
          `),ls(58,`p`,10),xC(59,`
            Add the `),ls(60,`code`),xC(61,`disabled`),hu(),xC(62,` attribute and the associated `),ls(63,`code`),xC(64,`<label>`),hu(),xC(65,`s
            are automatically styled to match with a lighter color to help indicate the
            input's state.
          `),hu(),xC(66,`
          `),ls(67,`app-docs-example`,11),xC(68,`
            `),ls(69,`div`,12),xC(70,`
              `),ls(71,`c-form-check`),xC(72,`
                `),ls(73,`input`,13),Ww(),hu(),xC(74,`
                `),ls(75,`label`,14),xC(76,`Disabled checkbox`),hu(),xC(77,`
              `),hu(),xC(78,`
              `),ls(79,`c-form-check`),xC(80,`
                `),ls(81,`input`,15),Ww(),hu(),xC(82,`
                `),ls(83,`label`,16),xC(84,`Disabled checked checkbox`),hu(),xC(85,`
              `),hu(),xC(86,`
            `),hu(),xC(87,`
          `),hu(),xC(88,`
        `),hu(),xC(89,`
      `),hu(),xC(90,`
    `),hu(),xC(91,`
    `),ls(92,`c-col`,2),xC(93,`
      `),ls(94,`c-card`,3),xC(95,`
        `),ls(96,`c-card-header`),xC(97,`
          `),ls(98,`strong`),xC(99,`Angular Radio`),hu(),xC(100,`
        `),hu(),xC(101,`
        `),ls(102,`c-card-body`),xC(103,`
          `),ls(104,`app-docs-example`,17),xC(105,`
            `),ls(106,`div`,18),xC(107,`
              `),ls(108,`c-form-check`),xC(109,`
                `),ls(110,`input`,19),Ww(),hu(),xC(111,`
                `),ls(112,`label`,20),xC(113,`Default radio`),hu(),xC(114,`
              `),hu(),xC(115,`
              `),ls(116,`c-form-check`),xC(117,`
                `),ls(118,`input`,21),Ww(),hu(),xC(119,`
                `),ls(120,`label`,20),xC(121,`Checked radio`),hu(),xC(122,`
              `),hu(),xC(123,`
            `),hu(),xC(124,`
          `),hu(),xC(125,`
        `),hu(),xC(126,`
      `),hu(),xC(127,`
    `),hu(),xC(128,`
    `),ls(129,`c-col`,2),xC(130,`
      `),ls(131,`c-card`,3),xC(132,`
        `),ls(133,`c-card-header`),xC(134,`
          `),ls(135,`strong`),xC(136,`Angular Radio`),hu(),xC(137,` `),ls(138,`small`),xC(139,`Disabled`),hu(),xC(140,`
        `),hu(),xC(141,`
        `),ls(142,`c-card-body`),xC(143,`
          `),ls(144,`p`,10),xC(145,`
            Add the `),ls(146,`code`),xC(147,`disabled`),hu(),xC(148,` attribute and the associated `),ls(149,`code`),xC(150,`<label>`),hu(),xC(151,`s
            are automatically styled to match with a lighter color to help indicate the
            input's state.
          `),hu(),xC(152,`
          `),ls(153,`app-docs-example`,22),xC(154,`
            `),ls(155,`div`,23),xC(156,`
              `),ls(157,`c-form-check`),xC(158,`
                `),ls(159,`input`,19),Ww(),hu(),xC(160,`
                `),ls(161,`label`,20),xC(162,`Default radio`),hu(),xC(163,`
              `),hu(),xC(164,`
              `),ls(165,`c-form-check`),xC(166,`
                `),ls(167,`input`,21),Ww(),hu(),xC(168,`
                `),ls(169,`label`,20),xC(170,`Checked radio`),hu(),xC(171,`
              `),hu(),xC(172,`
            `),hu(),xC(173,`
          `),hu(),xC(174,`
        `),hu(),xC(175,`
      `),hu(),xC(176,`
    `),hu(),xC(177,`
    `),ls(178,`c-col`,2),xC(179,`
      `),ls(180,`c-card`,3),xC(181,`
        `),ls(182,`c-card-header`),xC(183,`
          `),ls(184,`strong`),xC(185,`Angular Switches`),hu(),xC(186,`
        `),hu(),xC(187,`
        `),ls(188,`c-card-body`),xC(189,`
          `),ls(190,`p`,10),xC(191,`
            A switch has the markup of a custom checkbox but uses the `),ls(192,`code`),xC(193,`switch`),hu(),xC(194,` boolean
            properly to render a toggle switch. Switches also support the `),ls(195,`code`),xC(196,`disabled`),hu(),xC(197,`
            attribute.
          `),hu(),xC(198,`
          `),ls(199,`app-docs-example`,24),xC(200,`
            `),ls(201,`c-form-check`,25),xC(202,`
              `),Nm(203,`input`,26),xC(204,`
              `),ls(205,`label`,20),xC(206,`Default switch checkbox input`),hu(),xC(207,`
            `),hu(),xC(208,`
            `),ls(209,`c-form-check`,25),xC(210,`
              `),Nm(211,`input`,27),xC(212,`
              `),ls(213,`label`,20),xC(214,`Checked switch checkbox input`),hu(),xC(215,`
            `),hu(),xC(216,`
            `),ls(217,`c-form-check`,25),xC(218,`
              `),Nm(219,`input`,28),xC(220,`
              `),ls(221,`label`,20),xC(222,`Default switch checkbox input`),hu(),xC(223,`
            `),hu(),xC(224,`
            `),ls(225,`c-form-check`,25),xC(226,`
              `),Nm(227,`input`,29),xC(228,`
              `),ls(229,`label`,20),xC(230,`Checked switch checkbox input`),hu(),xC(231,`
            `),hu(),xC(232,`
          `),hu(),xC(233,`
        `),hu(),xC(234,`
      `),hu(),xC(235,`
    `),hu(),xC(236,`
    `),ls(237,`c-col`,2),xC(238,`
      `),ls(239,`c-card`,3),xC(240,`
        `),ls(241,`c-card-header`),xC(242,`
          `),ls(243,`strong`),xC(244,`Angular Switches`),hu(),xC(245,` `),ls(246,`small`),xC(247,`Sizes`),hu(),xC(248,`
        `),hu(),xC(249,`
        `),ls(250,`c-card-body`),xC(251,`
          `),ls(252,`app-docs-example`,30),xC(253,`
            `),ls(254,`c-form-check`,25),xC(255,`
              `),Nm(256,`input`,26),xC(257,`
              `),ls(258,`label`,20),xC(259,`Default switch checkbox input`),hu(),xC(260,`
            `),hu(),xC(261,`
            `),ls(262,`c-form-check`,31),xC(263,`
              `),Nm(264,`input`,26),xC(265,`
              `),ls(266,`label`,20),xC(267,`Large switch checkbox input`),hu(),xC(268,`
            `),hu(),xC(269,`
            `),ls(270,`c-form-check`,32),xC(271,`
              `),Nm(272,`input`,27),xC(273,`
              `),ls(274,`label`,20),xC(275,`Extra large switch checkbox input`),hu(),xC(276,`
            `),hu(),xC(277,`
          `),hu(),xC(278,`
        `),hu(),xC(279,`
      `),hu(),xC(280,`
    `),hu(),xC(281,`
    `),ls(282,`c-col`,2),xC(283,`
      `),ls(284,`c-card`,3),xC(285,`
        `),ls(286,`c-card-header`),xC(287,`
          `),ls(288,`strong`),xC(289,`Angular Checks and Radios`),hu(),xC(290,` `),ls(291,`small`),xC(292,`Default layout (stacked)`),hu(),xC(293,`
        `),hu(),xC(294,`
        `),ls(295,`c-card-body`),xC(296,`
          `),ls(297,`p`,10),xC(298,`
            By default, any number of checkboxes and radios that are immediate sibling will be
            vertically stacked and appropriately spaced.
          `),hu(),xC(299,`
          `),ls(300,`app-docs-example`,33),xC(301,`
            `),ls(302,`c-form-check`),xC(303,`
              `),Nm(304,`input`,34),xC(305,`
              `),ls(306,`label`,35),xC(307,`Default checkbox`),hu(),xC(308,`
            `),hu(),xC(309,`
            `),ls(310,`c-form-check`),xC(311,`
              `),Nm(312,`input`,36),xC(313,`
              `),ls(314,`label`,37),xC(315,`Disabled checkbox`),hu(),xC(316,`
            `),hu(),xC(317,`
          `),hu(),xC(318,`
          `),ls(319,`app-docs-example`,33),xC(320,`
            `),ls(321,`c-form-check`),xC(322,`
              `),Nm(323,`input`,38),xC(324,`
              `),ls(325,`label`,39),xC(326,`Default radio`),hu(),xC(327,`
            `),hu(),xC(328,`
            `),ls(329,`c-form-check`),xC(330,`
              `),Nm(331,`input`,40),xC(332,`
              `),ls(333,`label`,41),xC(334,`Second radio`),hu(),xC(335,`
            `),hu(),xC(336,`
            `),ls(337,`c-form-check`),xC(338,`
              `),Nm(339,`input`,42),xC(340,`
              `),ls(341,`label`,43),xC(342,`Disabled radio`),hu(),xC(343,`
            `),hu(),xC(344,`
          `),hu(),xC(345,`
        `),hu(),xC(346,`
      `),hu(),xC(347,`
    `),hu(),xC(348,`
    `),ls(349,`c-col`,2),xC(350,`
      `),ls(351,`c-card`,3),xC(352,`
        `),ls(353,`c-card-header`),xC(354,`
          `),ls(355,`strong`),xC(356,`Angular Checks and Radios`),hu(),xC(357,` `),ls(358,`small`),xC(359,`Inline`),hu(),xC(360,`
        `),hu(),xC(361,`
        `),ls(362,`c-card-body`),xC(363,`
          `),ls(364,`p`,10),xC(365,`
            Group checkboxes or radios on the same horizontal row by adding `),ls(366,`code`),xC(367,`inline`),hu(),xC(368,`
            boolean property to any `),ls(369,`code`),xC(370,`<c-form-check>`),hu(),xC(371,`.
          `),hu(),xC(372,`
          `),ls(373,`app-docs-example`,44),xC(374,`
            `),ls(375,`c-form-check`,45),xC(376,`
              `),Nm(377,`input`,46),xC(378,`
              `),ls(379,`label`,47),xC(380,`1`),hu(),xC(381,`
            `),hu(),xC(382,`
            `),ls(383,`c-form-check`,48),xC(384,`
              `),Nm(385,`input`,49),xC(386,`
              `),ls(387,`label`,50),xC(388,`2`),hu(),xC(389,`
            `),hu(),xC(390,`
            `),ls(391,`c-form-check`,48),xC(392,`
              `),Nm(393,`input`,51),xC(394,`
              `),ls(395,`label`,52),xC(396,`3 (disabled)`),hu(),xC(397,`
            `),hu(),xC(398,`

          `),hu(),xC(399,`
          `),ls(400,`app-docs-example`,44),xC(401,`
            `),ls(402,`c-form-check`,48),xC(403,`
              `),Nm(404,`input`,53),xC(405,`
              `),ls(406,`label`,54),xC(407,`1`),hu(),xC(408,`
            `),hu(),xC(409,`
            `),ls(410,`c-form-check`,48),xC(411,`
              `),Nm(412,`input`,55),xC(413,`
              `),ls(414,`label`,56),xC(415,`2`),hu(),xC(416,`
            `),hu(),xC(417,`
            `),ls(418,`c-form-check`,48),xC(419,`
              `),Nm(420,`input`,57),xC(421,`
              `),ls(422,`label`,58),xC(423,`3 (disabled)`),hu(),xC(424,`
            `),hu(),xC(425,`
          `),hu(),xC(426,`
        `),hu(),xC(427,`
      `),hu(),xC(428,`
    `),hu(),xC(429,`
    `),ls(430,`c-col`,2),xC(431,`
      `),ls(432,`c-card`,3),xC(433,`
        `),ls(434,`c-card-header`),xC(435,`
          `),ls(436,`strong`),xC(437,`Angular Checks and Radios`),hu(),xC(438,` `),ls(439,`small`),xC(440,`Without labels`),hu(),xC(441,`
        `),hu(),xC(442,`
        `),ls(443,`c-card-body`),xC(444,`
          `),ls(445,`p`,10),xC(446,`
            Remember to still provide some form of accessible name for assistive technologies (for
            instance, using `),ls(447,`code`),xC(448,`aria-label`),hu(),xC(449,`).
          `),hu(),xC(450,`
          `),ls(451,`app-docs-example`,59),xC(452,`
            `),ls(453,`div`),xC(454,`
              `),Nm(455,`input`,60),xC(456,`
            `),hu(),xC(457,`
            `),ls(458,`div`),xC(459,`
              `),Nm(460,`input`,61),xC(461,`
            `),hu(),xC(462,`
          `),hu(),xC(463,`
        `),hu(),xC(464,`
      `),hu(),xC(465,`
    `),hu(),xC(466,`
    `),ls(467,`c-col`,2),xC(468,`
      `),ls(469,`c-card`,3),xC(470,`
        `),ls(471,`c-card-header`),xC(472,`
          `),ls(473,`strong`),xC(474,`Toggle buttons`),hu(),xC(475,`
        `),hu(),xC(476,`
        `),ls(477,`c-card-body`),xC(478,`
          `),ls(479,`p`,10),xC(480,`
            Create button-like checkboxes and radio buttons by using `),ls(481,`code`),xC(482,`button`),hu(),xC(483,` boolean
            property on the `),ls(484,`code`),xC(485,`<CFormCheck>`),hu(),xC(486,` component. These toggle buttons can
            further be grouped in a button group if needed.
          `),hu(),xC(487,`
          `),ls(488,`app-docs-example`,62),xC(489,`
            `),ls(490,`div`,63),xC(491,`
              `),ls(492,`c-button-group`,64),xC(493,`
                `),ls(494,`input`,65),Ww(),hu(),xC(495,`
                `),ls(496,`label`,66),Pm(`click`,function(){return r.setCheckBoxValue(`checkbox1`)}),xC(497,`Checkbox 1`),hu(),xC(498,`

                `),ls(499,`input`,67),Ww(),hu(),xC(500,`
                `),ls(501,`label`,66),Pm(`click`,function(){return r.setCheckBoxValue(`checkbox2`)}),xC(502,`Checkbox 2`),hu(),xC(503,`

                `),ls(504,`input`,68),Ww(),hu(),xC(505,`
                `),ls(506,`label`,66),Pm(`click`,function(){return r.setCheckBoxValue(`checkbox3`)}),xC(507,`Disabled 3`),hu(),xC(508,`
              `),hu(),xC(509,`
            `),hu(),xC(510,`
          `),hu(),xC(511,`
          `),ls(512,`app-docs-example`),xC(513,`
            `),ls(514,`div`,69),xC(515,`
              `),ls(516,`c-button-group`,70),xC(517,`
                `),ls(518,`input`,71),Ww(),hu(),xC(519,`
                `),ls(520,`label`,72),Pm(`click`,function(){return r.setRadioValue(`Radio1`)}),xC(521,`Radio 1`),hu(),xC(522,`

                `),ls(523,`input`,73),Ww(),hu(),xC(524,`
                `),ls(525,`label`,74),Pm(`click`,function(){return r.setRadioValue(`Radio2`)}),xC(526,`Radio 2`),hu(),xC(527,`
                `),ls(528,`input`,75),Ww(),hu(),xC(529,`
                `),ls(530,`label`,76),Pm(`click`,function(){return r.setRadioValue(`Radio3`)}),xC(531,`Radio3`),hu(),xC(532,`
              `),hu(),xC(533,`
            `),hu(),xC(534,`
          `),hu(),xC(535,`
          `),ls(536,`h5`),xC(537,`Outlined styles`),hu(),xC(538,`
          `),ls(539,`p`,10),xC(540,`
            Different variants of button, such at the various outlined styles, are supported.
          `),hu(),xC(541,`
          `),ls(542,`app-docs-example`,62),xC(543,`
            `),ls(544,`div`,63),xC(545,`
              `),ls(546,`c-button-group`,64),xC(547,`
                `),ls(548,`input`,65),Ww(),hu(),xC(549,`
                `),ls(550,`label`,77),Pm(`click`,function(){return r.setCheckBoxValue(`checkbox1`)}),xC(551,`Checkbox 1`),hu(),xC(552,`

                `),ls(553,`input`,67),Ww(),hu(),xC(554,`
                `),ls(555,`label`,77),Pm(`click`,function(){return r.setCheckBoxValue(`checkbox2`)}),xC(556,`Checkbox 2`),hu(),xC(557,`

                `),ls(558,`input`,68),Ww(),hu(),xC(559,`
                `),ls(560,`label`,77),Pm(`click`,function(){return r.setCheckBoxValue(`checkbox3`)}),xC(561,`Disabled
                  3`),hu(),xC(562,`
              `),hu(),xC(563,`
            `),hu(),xC(564,`
          `),hu(),xC(565,`
          `),ls(566,`app-docs-example`),xC(567,`
            `),ls(568,`div`,69),xC(569,`
              `),ls(570,`c-button-group`,70),xC(571,`
                `),ls(572,`input`,78),Ww(),hu(),xC(573,`
                `),ls(574,`label`,79),Pm(`click`,function(){return r.setRadioValue(`Radio1`)}),xC(575,`Radio 1`),hu(),xC(576,`

                `),ls(577,`input`,80),Ww(),hu(),xC(578,`
                `),ls(579,`label`,81),Pm(`click`,function(){return r.setRadioValue(`Radio2`)}),xC(580,`Radio 2`),hu(),xC(581,`

                `),ls(582,`input`,82),Ww(),hu(),xC(583,`
                `),ls(584,`label`,83),Pm(`click`,function(){return r.setRadioValue(`Radio3`)}),xC(585,`Radio3`),hu(),xC(586,`
              `),hu(),xC(587,`
            `),hu(),xC(588,`
          `),hu(),xC(589,`
        `),hu(),xC(590,`
      `),hu(),xC(591,`
    `),hu(),xC(592,`
  `),hu(),xC(593,`
`),hu()),d&2&&(lw(4),Mm(`formGroup`,r.formGroup),lw(20),qw(),lw(8),Mm(`checked`,!0),qw(),lw(41),qw(),lw(8),qw(),lw(29),qw(),lw(8),qw(),lw(41),qw(),lw(8),qw(),lw(34),Mm(`switch`,!0),lw(8),Mm(`switch`,!0),lw(8),Mm(`switch`,!0),lw(8),Mm(`switch`,!0),lw(29),Mm(`switch`,!0),lw(121),Mm(`inline`,!0),lw(119),qw(),lw(5),qw(),lw(5),qw(),lw(14),qw(),lw(5),qw(),lw(5),Cm(`disabled`,!0),qw(),lw(20),qw(),lw(5),qw(),lw(5),qw(),lw(14),qw(),lw(5),qw(),lw(5),Cm(`disabled`,!0),qw())},dependencies:[U2,Wu,GE,eo,YS,AM,bl,KC,ju,zu,QC,O2,I1,Io,t1,xo,$,P2,Hy,K0,v2,Fr,c],encapsulation:2})}};export{H as ChecksRadiosComponent};