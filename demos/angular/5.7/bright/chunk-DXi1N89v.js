import"./chunk-CjX3Lv8E.js";import"./chunk-p8dbOgJW.js";import{t as $}from"./chunk-DcP8Xo-Q.js";import{t as c}from"./chunk-DUx4Jb5t.js";import{Bt as ZS,Fa as hu,Fo as l,Ii as Qw,Jn as q2,Mt as X2,Nt as XC,O as Fr,Oi as Nm,Rt as Yu,Sn as i1,Tn as j2,V as JE,Va as kC,Zi as Vm,Zn as qy,Zt as bl,ct as QC,dr as w2,ha as b,io as pw,jt as Wu,ko as xm,l as $u,ni as Am,on as eA,ot as Q0,rt as PM,sa as Zw,un as eo,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-BWQSPUJM.js";var H=class p{constructor(){this.formBuilder=b(eA);this.formGroup=this.formBuilder.group({flexRadioGroup:this.formBuilder.group({flexRadioDefault:this.formBuilder.control(`two`)}),flexRadioGroupDisabled:this.formBuilder.group({flexRadioDefault:this.formBuilder.control({value:`two`,disabled:!0})}),flexCheckGroup:this.formBuilder.group({checkOne:[!1],checkTwo:[!0]}),flexCheckGroupDisabled:this.formBuilder.group({checkThree:[{value:!1,disabled:!0}],checkFour:[{value:!0,disabled:!0}]}),btnCheckGroup:this.formBuilder.group({checkbox1:[!0],checkbox2:[!1],checkbox3:[{value:!1,disabled:!0}]}),btnRadioGroup:this.formBuilder.group({radio1:this.formBuilder.control({value:`Radio2`})})})}setCheckBoxValue(s){let d=this.formGroup.controls.btnCheckGroup,r=d.get(s)?.value,c=l({},d.value);c[s]=!r,d.patchValue(c)}setRadioValue(s){this.formGroup.controls.btnRadioGroup.setValue({radio1:s})}static{this.ɵfac=function(d){return new(d||p)}}static{this.ɵcmp=Hb({type:p,selectors:[[`app-checks-radios`]],decls:594,vars:10,consts:[[`href`,`forms/checks-radios`,`title`,`Check & Radios`],[`cForm`,``,3,`formGroup`],[`xs`,`12`],[1,`mb-4`],[`href`,`forms/checks-radios`],[`formGroupName`,`flexCheckGroup`],[`cFormCheckInput`,``,`formControlName`,`checkOne`,`id`,`checkOne`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkOne`],[`cFormCheckInput`,``,`formControlName`,`checkTwo`,`id`,`checkTwo`,`type`,`checkbox`,3,`checked`],[`cFormCheckLabel`,``,`for`,`checkTwo`],[1,`text-body-secondary`,`small`],[`href`,`forms/checks-radios#disabled`],[`formGroupName`,`flexCheckGroupDisabled`],[`cFormCheckInput`,``,`formControlName`,`checkThree`,`id`,`checkThree`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkThree`],[`cFormCheckInput`,``,`formControlName`,`checkFour`,`id`,`checkFour`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`checkFour`],[`href`,`forms/checks-radios#radios`],[`formGroupName`,`flexRadioGroup`],[`cFormCheckInput`,``,`formControlName`,`flexRadioDefault`,`type`,`radio`,`value`,`one`],[`cFormCheckLabel`,``],[`cFormCheckInput`,``,`formControlName`,`flexRadioDefault`,`type`,`radio`,`value`,`two`],[`href`,`forms/checks-radios#disabled-1`],[`formGroupName`,`flexRadioGroupDisabled`],[`href`,`forms/checks-radios#switches`],[3,`switch`],[`cFormCheckInput`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`checked`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`disabled`,``,`type`,`checkbox`],[`cFormCheckInput`,``,`checked`,``,`disabled`,``,`type`,`checkbox`],[`href`,`forms/checks-radios#sizes`],[`sizing`,`lg`,`switch`,``],[`sizing`,`xl`,`switch`,``],[`href`,`forms/checks-radios#default-stacked`],[`cFormCheckInput`,``,`id`,`stackOne`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`stackOne`],[`cFormCheckInput`,``,`disabled`,``,`id`,`stackTwo`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`stackTwo`],[`cFormCheckInput`,``,`checked`,``,`id`,`radioStack1`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack1`],[`cFormCheckInput`,``,`id`,`radioStack2`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`radioStack3`,`name`,`radioStack`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioStack3`],[`href`,`forms/checks-radios#inline`],[3,`inline`],[`cFormCheckInput`,``,`id`,`inline1`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline1`],[`inline`,``],[`cFormCheckInput`,``,`id`,`inline2`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`inline3`,`type`,`checkbox`],[`cFormCheckLabel`,``,`for`,`inline3`],[`cFormCheckInput`,``,`checked`,``,`id`,`radioinline1`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline1`],[`cFormCheckInput`,``,`id`,`radioinline2`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline2`],[`cFormCheckInput`,``,`disabled`,``,`id`,`radioinline3`,`name`,`radioinline`,`type`,`radio`],[`cFormCheckLabel`,``,`for`,`radioinline3`],[`href`,`forms/checks-radios#without-labels`],[`cFormCheckInput`,``,`id`,`nolabelCheck`,`name`,`nolabelCheck`,`type`,`checkbox`],[`cFormCheckInput`,``,`id`,`nolabelRadio`,`name`,`nolabelRadio`,`type`,`radio`],[`href`,`forms/checks-radios#toggle-buttons`],[`formGroupName`,`btnCheckGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[`formGroupName`,`btnRadioGroup`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`id`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio1`,`variant`,`ghost`,3,`click`],[`formControlName`,`radio1`,`id`,`radio2`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio2`,`variant`,`ghost`,3,`click`],[`formControlName`,`radio1`,`id`,`radio3`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`for`,`radio3`,`variant`,`ghost`,3,`click`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio1o`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`for`,`radio1o`,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio2o`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`color`,`success`,`for`,`radio2o`,`variant`,`outline`,3,`click`],[`formControlName`,`radio1`,`id`,`radio3o`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`cButton`,``,`color`,`secondary`,`for`,`radio3o`,`variant`,`outline`,3,`click`]],template:function(d,r){d&1&&(cs(0,`c-row`),kC(1,`
  `),Am(2,`app-docs-components`,0),kC(3,`
  `),cs(4,`form`,1),kC(5,`
    `),cs(6,`c-col`,2),kC(7,`
      `),cs(8,`c-card`,3),kC(9,`
        `),cs(10,`c-card-header`),kC(11,`
          `),cs(12,`strong`),kC(13,`Angular Checkbox`),hu(),kC(14,`
        `),hu(),kC(15,`
        `),cs(16,`c-card-body`),kC(17,`
          `),cs(18,`app-docs-example`,4),kC(19,`
            `),cs(20,`div`,5),kC(21,`
              `),cs(22,`c-form-check`),kC(23,`
                `),cs(24,`input`,6),Qw(),hu(),kC(25,`
                `),cs(26,`label`,7),kC(27,`Default checkbox`),hu(),kC(28,`
              `),hu(),kC(29,`
              `),cs(30,`c-form-check`),kC(31,`
                `),cs(32,`input`,8),Qw(),hu(),kC(33,`
                `),cs(34,`label`,9),kC(35,`Checked checkbox`),hu(),kC(36,`
              `),hu(),kC(37,`
            `),hu(),kC(38,`
          `),hu(),kC(39,`
        `),hu(),kC(40,`
      `),hu(),kC(41,`
    `),hu(),kC(42,`
    `),cs(43,`c-col`,2),kC(44,`
      `),cs(45,`c-card`,3),kC(46,`
        `),cs(47,`c-card-header`),kC(48,`
          `),cs(49,`strong`),kC(50,`Angular Checkbox`),hu(),kC(51,` `),cs(52,`small`),kC(53,`Disabled`),hu(),kC(54,`
        `),hu(),kC(55,`
        `),cs(56,`c-card-body`),kC(57,`
          `),cs(58,`p`,10),kC(59,`
            Add the `),cs(60,`code`),kC(61,`disabled`),hu(),kC(62,` attribute and the associated `),cs(63,`code`),kC(64,`<label>`),hu(),kC(65,`s
            are automatically styled to match with a lighter color to help indicate the
            input's state.
          `),hu(),kC(66,`
          `),cs(67,`app-docs-example`,11),kC(68,`
            `),cs(69,`div`,12),kC(70,`
              `),cs(71,`c-form-check`),kC(72,`
                `),cs(73,`input`,13),Qw(),hu(),kC(74,`
                `),cs(75,`label`,14),kC(76,`Disabled checkbox`),hu(),kC(77,`
              `),hu(),kC(78,`
              `),cs(79,`c-form-check`),kC(80,`
                `),cs(81,`input`,15),Qw(),hu(),kC(82,`
                `),cs(83,`label`,16),kC(84,`Disabled checked checkbox`),hu(),kC(85,`
              `),hu(),kC(86,`
            `),hu(),kC(87,`
          `),hu(),kC(88,`
        `),hu(),kC(89,`
      `),hu(),kC(90,`
    `),hu(),kC(91,`
    `),cs(92,`c-col`,2),kC(93,`
      `),cs(94,`c-card`,3),kC(95,`
        `),cs(96,`c-card-header`),kC(97,`
          `),cs(98,`strong`),kC(99,`Angular Radio`),hu(),kC(100,`
        `),hu(),kC(101,`
        `),cs(102,`c-card-body`),kC(103,`
          `),cs(104,`app-docs-example`,17),kC(105,`
            `),cs(106,`div`,18),kC(107,`
              `),cs(108,`c-form-check`),kC(109,`
                `),cs(110,`input`,19),Qw(),hu(),kC(111,`
                `),cs(112,`label`,20),kC(113,`Default radio`),hu(),kC(114,`
              `),hu(),kC(115,`
              `),cs(116,`c-form-check`),kC(117,`
                `),cs(118,`input`,21),Qw(),hu(),kC(119,`
                `),cs(120,`label`,20),kC(121,`Checked radio`),hu(),kC(122,`
              `),hu(),kC(123,`
            `),hu(),kC(124,`
          `),hu(),kC(125,`
        `),hu(),kC(126,`
      `),hu(),kC(127,`
    `),hu(),kC(128,`
    `),cs(129,`c-col`,2),kC(130,`
      `),cs(131,`c-card`,3),kC(132,`
        `),cs(133,`c-card-header`),kC(134,`
          `),cs(135,`strong`),kC(136,`Angular Radio`),hu(),kC(137,` `),cs(138,`small`),kC(139,`Disabled`),hu(),kC(140,`
        `),hu(),kC(141,`
        `),cs(142,`c-card-body`),kC(143,`
          `),cs(144,`p`,10),kC(145,`
            Add the `),cs(146,`code`),kC(147,`disabled`),hu(),kC(148,` attribute and the associated `),cs(149,`code`),kC(150,`<label>`),hu(),kC(151,`s
            are automatically styled to match with a lighter color to help indicate the
            input's state.
          `),hu(),kC(152,`
          `),cs(153,`app-docs-example`,22),kC(154,`
            `),cs(155,`div`,23),kC(156,`
              `),cs(157,`c-form-check`),kC(158,`
                `),cs(159,`input`,19),Qw(),hu(),kC(160,`
                `),cs(161,`label`,20),kC(162,`Default radio`),hu(),kC(163,`
              `),hu(),kC(164,`
              `),cs(165,`c-form-check`),kC(166,`
                `),cs(167,`input`,21),Qw(),hu(),kC(168,`
                `),cs(169,`label`,20),kC(170,`Checked radio`),hu(),kC(171,`
              `),hu(),kC(172,`
            `),hu(),kC(173,`
          `),hu(),kC(174,`
        `),hu(),kC(175,`
      `),hu(),kC(176,`
    `),hu(),kC(177,`
    `),cs(178,`c-col`,2),kC(179,`
      `),cs(180,`c-card`,3),kC(181,`
        `),cs(182,`c-card-header`),kC(183,`
          `),cs(184,`strong`),kC(185,`Angular Switches`),hu(),kC(186,`
        `),hu(),kC(187,`
        `),cs(188,`c-card-body`),kC(189,`
          `),cs(190,`p`,10),kC(191,`
            A switch has the markup of a custom checkbox but uses the `),cs(192,`code`),kC(193,`switch`),hu(),kC(194,` boolean
            properly to render a toggle switch. Switches also support the `),cs(195,`code`),kC(196,`disabled`),hu(),kC(197,`
            attribute.
          `),hu(),kC(198,`
          `),cs(199,`app-docs-example`,24),kC(200,`
            `),cs(201,`c-form-check`,25),kC(202,`
              `),Am(203,`input`,26),kC(204,`
              `),cs(205,`label`,20),kC(206,`Default switch checkbox input`),hu(),kC(207,`
            `),hu(),kC(208,`
            `),cs(209,`c-form-check`,25),kC(210,`
              `),Am(211,`input`,27),kC(212,`
              `),cs(213,`label`,20),kC(214,`Checked switch checkbox input`),hu(),kC(215,`
            `),hu(),kC(216,`
            `),cs(217,`c-form-check`,25),kC(218,`
              `),Am(219,`input`,28),kC(220,`
              `),cs(221,`label`,20),kC(222,`Default switch checkbox input`),hu(),kC(223,`
            `),hu(),kC(224,`
            `),cs(225,`c-form-check`,25),kC(226,`
              `),Am(227,`input`,29),kC(228,`
              `),cs(229,`label`,20),kC(230,`Checked switch checkbox input`),hu(),kC(231,`
            `),hu(),kC(232,`
          `),hu(),kC(233,`
        `),hu(),kC(234,`
      `),hu(),kC(235,`
    `),hu(),kC(236,`
    `),cs(237,`c-col`,2),kC(238,`
      `),cs(239,`c-card`,3),kC(240,`
        `),cs(241,`c-card-header`),kC(242,`
          `),cs(243,`strong`),kC(244,`Angular Switches`),hu(),kC(245,` `),cs(246,`small`),kC(247,`Sizes`),hu(),kC(248,`
        `),hu(),kC(249,`
        `),cs(250,`c-card-body`),kC(251,`
          `),cs(252,`app-docs-example`,30),kC(253,`
            `),cs(254,`c-form-check`,25),kC(255,`
              `),Am(256,`input`,26),kC(257,`
              `),cs(258,`label`,20),kC(259,`Default switch checkbox input`),hu(),kC(260,`
            `),hu(),kC(261,`
            `),cs(262,`c-form-check`,31),kC(263,`
              `),Am(264,`input`,26),kC(265,`
              `),cs(266,`label`,20),kC(267,`Large switch checkbox input`),hu(),kC(268,`
            `),hu(),kC(269,`
            `),cs(270,`c-form-check`,32),kC(271,`
              `),Am(272,`input`,27),kC(273,`
              `),cs(274,`label`,20),kC(275,`Extra large switch checkbox input`),hu(),kC(276,`
            `),hu(),kC(277,`
          `),hu(),kC(278,`
        `),hu(),kC(279,`
      `),hu(),kC(280,`
    `),hu(),kC(281,`
    `),cs(282,`c-col`,2),kC(283,`
      `),cs(284,`c-card`,3),kC(285,`
        `),cs(286,`c-card-header`),kC(287,`
          `),cs(288,`strong`),kC(289,`Angular Checks and Radios`),hu(),kC(290,` `),cs(291,`small`),kC(292,`Default layout (stacked)`),hu(),kC(293,`
        `),hu(),kC(294,`
        `),cs(295,`c-card-body`),kC(296,`
          `),cs(297,`p`,10),kC(298,`
            By default, any number of checkboxes and radios that are immediate sibling will be
            vertically stacked and appropriately spaced.
          `),hu(),kC(299,`
          `),cs(300,`app-docs-example`,33),kC(301,`
            `),cs(302,`c-form-check`),kC(303,`
              `),Am(304,`input`,34),kC(305,`
              `),cs(306,`label`,35),kC(307,`Default checkbox`),hu(),kC(308,`
            `),hu(),kC(309,`
            `),cs(310,`c-form-check`),kC(311,`
              `),Am(312,`input`,36),kC(313,`
              `),cs(314,`label`,37),kC(315,`Disabled checkbox`),hu(),kC(316,`
            `),hu(),kC(317,`
          `),hu(),kC(318,`
          `),cs(319,`app-docs-example`,33),kC(320,`
            `),cs(321,`c-form-check`),kC(322,`
              `),Am(323,`input`,38),kC(324,`
              `),cs(325,`label`,39),kC(326,`Default radio`),hu(),kC(327,`
            `),hu(),kC(328,`
            `),cs(329,`c-form-check`),kC(330,`
              `),Am(331,`input`,40),kC(332,`
              `),cs(333,`label`,41),kC(334,`Second radio`),hu(),kC(335,`
            `),hu(),kC(336,`
            `),cs(337,`c-form-check`),kC(338,`
              `),Am(339,`input`,42),kC(340,`
              `),cs(341,`label`,43),kC(342,`Disabled radio`),hu(),kC(343,`
            `),hu(),kC(344,`
          `),hu(),kC(345,`
        `),hu(),kC(346,`
      `),hu(),kC(347,`
    `),hu(),kC(348,`
    `),cs(349,`c-col`,2),kC(350,`
      `),cs(351,`c-card`,3),kC(352,`
        `),cs(353,`c-card-header`),kC(354,`
          `),cs(355,`strong`),kC(356,`Angular Checks and Radios`),hu(),kC(357,` `),cs(358,`small`),kC(359,`Inline`),hu(),kC(360,`
        `),hu(),kC(361,`
        `),cs(362,`c-card-body`),kC(363,`
          `),cs(364,`p`,10),kC(365,`
            Group checkboxes or radios on the same horizontal row by adding `),cs(366,`code`),kC(367,`inline`),hu(),kC(368,`
            boolean property to any `),cs(369,`code`),kC(370,`<c-form-check>`),hu(),kC(371,`.
          `),hu(),kC(372,`
          `),cs(373,`app-docs-example`,44),kC(374,`
            `),cs(375,`c-form-check`,45),kC(376,`
              `),Am(377,`input`,46),kC(378,`
              `),cs(379,`label`,47),kC(380,`1`),hu(),kC(381,`
            `),hu(),kC(382,`
            `),cs(383,`c-form-check`,48),kC(384,`
              `),Am(385,`input`,49),kC(386,`
              `),cs(387,`label`,50),kC(388,`2`),hu(),kC(389,`
            `),hu(),kC(390,`
            `),cs(391,`c-form-check`,48),kC(392,`
              `),Am(393,`input`,51),kC(394,`
              `),cs(395,`label`,52),kC(396,`3 (disabled)`),hu(),kC(397,`
            `),hu(),kC(398,`

          `),hu(),kC(399,`
          `),cs(400,`app-docs-example`,44),kC(401,`
            `),cs(402,`c-form-check`,48),kC(403,`
              `),Am(404,`input`,53),kC(405,`
              `),cs(406,`label`,54),kC(407,`1`),hu(),kC(408,`
            `),hu(),kC(409,`
            `),cs(410,`c-form-check`,48),kC(411,`
              `),Am(412,`input`,55),kC(413,`
              `),cs(414,`label`,56),kC(415,`2`),hu(),kC(416,`
            `),hu(),kC(417,`
            `),cs(418,`c-form-check`,48),kC(419,`
              `),Am(420,`input`,57),kC(421,`
              `),cs(422,`label`,58),kC(423,`3 (disabled)`),hu(),kC(424,`
            `),hu(),kC(425,`
          `),hu(),kC(426,`
        `),hu(),kC(427,`
      `),hu(),kC(428,`
    `),hu(),kC(429,`
    `),cs(430,`c-col`,2),kC(431,`
      `),cs(432,`c-card`,3),kC(433,`
        `),cs(434,`c-card-header`),kC(435,`
          `),cs(436,`strong`),kC(437,`Angular Checks and Radios`),hu(),kC(438,` `),cs(439,`small`),kC(440,`Without labels`),hu(),kC(441,`
        `),hu(),kC(442,`
        `),cs(443,`c-card-body`),kC(444,`
          `),cs(445,`p`,10),kC(446,`
            Remember to still provide some form of accessible name for assistive technologies (for
            instance, using `),cs(447,`code`),kC(448,`aria-label`),hu(),kC(449,`).
          `),hu(),kC(450,`
          `),cs(451,`app-docs-example`,59),kC(452,`
            `),cs(453,`div`),kC(454,`
              `),Am(455,`input`,60),kC(456,`
            `),hu(),kC(457,`
            `),cs(458,`div`),kC(459,`
              `),Am(460,`input`,61),kC(461,`
            `),hu(),kC(462,`
          `),hu(),kC(463,`
        `),hu(),kC(464,`
      `),hu(),kC(465,`
    `),hu(),kC(466,`
    `),cs(467,`c-col`,2),kC(468,`
      `),cs(469,`c-card`,3),kC(470,`
        `),cs(471,`c-card-header`),kC(472,`
          `),cs(473,`strong`),kC(474,`Toggle buttons`),hu(),kC(475,`
        `),hu(),kC(476,`
        `),cs(477,`c-card-body`),kC(478,`
          `),cs(479,`p`,10),kC(480,`
            Create button-like checkboxes and radio buttons by using `),cs(481,`code`),kC(482,`button`),hu(),kC(483,` boolean
            property on the `),cs(484,`code`),kC(485,`<CFormCheck>`),hu(),kC(486,` component. These toggle buttons can
            further be grouped in a button group if needed.
          `),hu(),kC(487,`
          `),cs(488,`app-docs-example`,62),kC(489,`
            `),cs(490,`div`,63),kC(491,`
              `),cs(492,`c-button-group`,64),kC(493,`
                `),cs(494,`input`,65),Qw(),hu(),kC(495,`
                `),cs(496,`label`,66),Vm(`click`,function(){return r.setCheckBoxValue(`checkbox1`)}),kC(497,`Checkbox 1`),hu(),kC(498,`

                `),cs(499,`input`,67),Qw(),hu(),kC(500,`
                `),cs(501,`label`,66),Vm(`click`,function(){return r.setCheckBoxValue(`checkbox2`)}),kC(502,`Checkbox 2`),hu(),kC(503,`

                `),cs(504,`input`,68),Qw(),hu(),kC(505,`
                `),cs(506,`label`,66),Vm(`click`,function(){return r.setCheckBoxValue(`checkbox3`)}),kC(507,`Disabled 3`),hu(),kC(508,`
              `),hu(),kC(509,`
            `),hu(),kC(510,`
          `),hu(),kC(511,`
          `),cs(512,`app-docs-example`),kC(513,`
            `),cs(514,`div`,69),kC(515,`
              `),cs(516,`c-button-group`,70),kC(517,`
                `),cs(518,`input`,71),Qw(),hu(),kC(519,`
                `),cs(520,`label`,72),Vm(`click`,function(){return r.setRadioValue(`Radio1`)}),kC(521,`Radio 1`),hu(),kC(522,`

                `),cs(523,`input`,73),Qw(),hu(),kC(524,`
                `),cs(525,`label`,74),Vm(`click`,function(){return r.setRadioValue(`Radio2`)}),kC(526,`Radio 2`),hu(),kC(527,`
                `),cs(528,`input`,75),Qw(),hu(),kC(529,`
                `),cs(530,`label`,76),Vm(`click`,function(){return r.setRadioValue(`Radio3`)}),kC(531,`Radio3`),hu(),kC(532,`
              `),hu(),kC(533,`
            `),hu(),kC(534,`
          `),hu(),kC(535,`
          `),cs(536,`h5`),kC(537,`Outlined styles`),hu(),kC(538,`
          `),cs(539,`p`,10),kC(540,`
            Different variants of button, such at the various outlined styles, are supported.
          `),hu(),kC(541,`
          `),cs(542,`app-docs-example`,62),kC(543,`
            `),cs(544,`div`,63),kC(545,`
              `),cs(546,`c-button-group`,64),kC(547,`
                `),cs(548,`input`,65),Qw(),hu(),kC(549,`
                `),cs(550,`label`,77),Vm(`click`,function(){return r.setCheckBoxValue(`checkbox1`)}),kC(551,`Checkbox 1`),hu(),kC(552,`

                `),cs(553,`input`,67),Qw(),hu(),kC(554,`
                `),cs(555,`label`,77),Vm(`click`,function(){return r.setCheckBoxValue(`checkbox2`)}),kC(556,`Checkbox 2`),hu(),kC(557,`

                `),cs(558,`input`,68),Qw(),hu(),kC(559,`
                `),cs(560,`label`,77),Vm(`click`,function(){return r.setCheckBoxValue(`checkbox3`)}),kC(561,`Disabled
                  3`),hu(),kC(562,`
              `),hu(),kC(563,`
            `),hu(),kC(564,`
          `),hu(),kC(565,`
          `),cs(566,`app-docs-example`),kC(567,`
            `),cs(568,`div`,69),kC(569,`
              `),cs(570,`c-button-group`,70),kC(571,`
                `),cs(572,`input`,78),Qw(),hu(),kC(573,`
                `),cs(574,`label`,79),Vm(`click`,function(){return r.setRadioValue(`Radio1`)}),kC(575,`Radio 1`),hu(),kC(576,`

                `),cs(577,`input`,80),Qw(),hu(),kC(578,`
                `),cs(579,`label`,81),Vm(`click`,function(){return r.setRadioValue(`Radio2`)}),kC(580,`Radio 2`),hu(),kC(581,`

                `),cs(582,`input`,82),Qw(),hu(),kC(583,`
                `),cs(584,`label`,83),Vm(`click`,function(){return r.setRadioValue(`Radio3`)}),kC(585,`Radio3`),hu(),kC(586,`
              `),hu(),kC(587,`
            `),hu(),kC(588,`
          `),hu(),kC(589,`
        `),hu(),kC(590,`
      `),hu(),kC(591,`
    `),hu(),kC(592,`
  `),hu(),kC(593,`
`),hu()),d&2&&(pw(4),xm(`formGroup`,r.formGroup),pw(20),Zw(),pw(8),xm(`checked`,!0),Zw(),pw(41),Zw(),pw(8),Zw(),pw(29),Zw(),pw(8),Zw(),pw(41),Zw(),pw(8),Zw(),pw(34),xm(`switch`,!0),pw(8),xm(`switch`,!0),pw(8),xm(`switch`,!0),pw(8),xm(`switch`,!0),pw(29),xm(`switch`,!0),pw(121),xm(`inline`,!0),pw(119),Zw(),pw(5),Zw(),pw(5),Zw(),pw(14),Zw(),pw(5),Zw(),pw(5),Nm(`disabled`,!0),Zw(),pw(20),Zw(),pw(5),Zw(),pw(5),Zw(),pw(14),Zw(),pw(5),Zw(),pw(5),Nm(`disabled`,!0),Zw())},dependencies:[X2,Yu,JE,eo,ZS,PM,bl,QC,$u,Wu,XC,j2,T1,Io,i1,xo,$,q2,qy,Q0,w2,Fr,c],encapsulation:2})}};export{H as ChecksRadiosComponent};