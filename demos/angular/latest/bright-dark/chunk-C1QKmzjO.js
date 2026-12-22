import"./chunk-B2XvlwvJ.js";import"./chunk-AfW_uq7t.js";import{t as $}from"./chunk-h2adk7tt.js";import{t as c}from"./chunk-De3hCG7w.js";import{Bt as ZS,Fa as hu,H as K2,Ii as Qw,L as I2,Mo as zC,Mt as X2,O as Fr,Pt as XE,Rt as Yu,Sn as i1,V as JE,Va as kC,Wt as _i,Zi as Vm,Zt as bl,ct as QC,dr as w2,dt as Qn,ha as b,hn as fi,io as pw,jt as Wu,kn as l2,ko as xm,kt as W2,l as $u,ln as ed,lt as QE,ni as Am,on as eA,ot as Q0,qn as q0,rt as PM,sa as Zw,tn as cn,un as eo,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-DXEJTZZI.js";var l=()=>[];var X=class S{constructor(){this.formBuilder=b(eA);this.formCheck1=this.formBuilder.group({checkbox1:!1,checkbox2:!1,checkbox3:!1});this.formRadio1=new QE({radio1:new XE(`Radio1`)})}setCheckBoxValue(p){let s=this.formCheck1.get(p)?.value,a=this.formCheck1.value;a[p]=!s,this.formCheck1.setValue(a)}setRadioValue(p){this.formRadio1.setValue({radio1:p})}static{this.ɵfac=function(s){return new(s||S)}}static{this.ɵcmp=Hb({type:S,selectors:[[`app-button-groups`]],decls:661,vars:53,consts:[[`xs`,`12`],[`href`,`components/button-group`,`title`,`Button Group`],[1,`mb-4`],[`href`,`components/button-group`],[`aria-label`,`Basic example`,`role`,`group`],[`cButton`,``,`color`,`primary`],[`cButton`,``,`color`,`primary`,3,`active`,`routerLink`],[`cButton`,``,`color`,`primary`,3,`routerLink`],[`href`,`components/button-group#mixed-styles`],[`aria-label`,`Basic mixed styles example`,`role`,`group`],[`cButton`,``,`color`,`danger`],[`cButton`,``,`color`,`warning`],[`cButton`,``,`color`,`success`],[`href`,`components/button-group#outlined-styles`],[`aria-label`,`Basic outlined example`,`role`,`group`],[`cButton`,``,`color`,`primary`,`variant`,`outline`],[`href`,`components/button-group#checkbox-and-radio-button-groups`],[3,`formGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[1,`mb-3`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`href`,`components/button-group#button-toolbar`],[`aria-label`,`Toolbar with button groups`,`role`,`group`],[`aria-label`,`First group`,`role`,`group`,1,`me-2`],[`aria-label`,`Second group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`secondary`],[`aria-label`,`Third group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`info`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`mb-3`],[`cButton`,``,`color`,`secondary`,`variant`,`outline`],[`cInputGroupText`,``],[`aria-describedby`,`btnGroupAddon`,`aria-label`,`Input group example`,`cFormControl`,``,`placeholder`,`Input group example`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`justify-content-between`],[`href`,`components/button-group#sizing`],[`aria-label`,`Large button group`,`role`,`group`,`size`,`lg`,1,`m-1`],[`cButton`,``,`color`,`dark`,`variant`,`outline`],[`aria-label`,`Default button group`,`role`,`group`,1,`m-1`],[`aria-label`,`Small button group`,`role`,`group`,`size`,`sm`,1,`m-1`],[1,`text-body-secondary`,`small`],[`href`,`components/button-group#nesting`],[`aria-label`,`Button group with nested dropdown`,`role`,`group`],[`variant`,`btn-group`],[`cButton`,``,`cDropdownToggle`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`cDropdownDivider`,``],[`href`,`components/button-group/#vertical-variation`],[`aria-label`,`Vertical button group`,`role`,`group`,3,`vertical`],[`cButton`,``,`color`,`dark`],[`placement`,`right-start`,`variant`,`btn-group`],[`cDropdownMenu`,``,`dark`,``],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`variant`,`outline`,3,`click`]],template:function(s,a){s&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Button Group`),hu(),kC(12,` `),cs(13,`span`),kC(14,`Basic example`),hu(),kC(15,`
      `),hu(),kC(16,`
      `),cs(17,`c-card-body`),kC(18,`
        `),cs(19,`p`),kC(20,`
          Wrap a series of `),cs(21,`code`),kC(22,`<CButton>`),hu(),kC(23,` components in
          `),cs(24,`code`),kC(25,`<c-button-group>`),hu(),kC(26,`.
        `),hu(),kC(27,`
        `),cs(28,`app-docs-example`,3),kC(29,`
          `),cs(30,`c-button-group`,4),kC(31,`
            `),cs(32,`button`,5),kC(33,`Left`),hu(),kC(34,`
            `),cs(35,`button`,5),kC(36,`Middle`),hu(),kC(37,`
            `),cs(38,`button`,5),kC(39,`Right`),hu(),kC(40,`
          `),hu(),kC(41,`
        `),hu(),kC(42,`
        `),cs(43,`p`),kC(44,`
          These classes can also be added to groups of links, as an alternative to the
          `),cs(45,`code`),kC(46,`<CNav>`),hu(),kC(47,` components.
        `),hu(),kC(48,`
        `),cs(49,`app-docs-example`,3),kC(50,`
          `),cs(51,`c-button-group`),kC(52,`
            `),cs(53,`a`,6),kC(54,`
              Active link
            `),hu(),kC(55,`
            `),cs(56,`a`,7),kC(57,`
              Link
            `),hu(),kC(58,`
            `),cs(59,`a`,7),kC(60,`
              Link
            `),hu(),kC(61,`
          `),hu(),kC(62,`
        `),hu(),kC(63,`
      `),hu(),kC(64,`
    `),hu(),kC(65,`
  `),hu(),kC(66,`
  `),cs(67,`c-col`,0),kC(68,`
    `),cs(69,`c-card`,2),kC(70,`
      `),cs(71,`c-card-header`),kC(72,`
        `),cs(73,`strong`),kC(74,`Angular Button Group`),hu(),kC(75,` `),cs(76,`span`),kC(77,`Mixed styles`),hu(),kC(78,`
      `),hu(),kC(79,`
      `),cs(80,`c-card-body`),kC(81,`
        `),cs(82,`app-docs-example`,8),kC(83,`
          `),cs(84,`c-button-group`,9),kC(85,`
            `),cs(86,`button`,10),kC(87,`Left`),hu(),kC(88,`
            `),cs(89,`button`,11),kC(90,`Middle`),hu(),kC(91,`
            `),cs(92,`button`,12),kC(93,`Right`),hu(),kC(94,`
          `),hu(),kC(95,`
        `),hu(),kC(96,`
      `),hu(),kC(97,`
    `),hu(),kC(98,`
  `),hu(),kC(99,`
  `),cs(100,`c-col`,0),kC(101,`
    `),cs(102,`c-card`,2),kC(103,`
      `),cs(104,`c-card-header`),kC(105,`
        `),cs(106,`strong`),kC(107,`Angular Button Group`),hu(),kC(108,` `),cs(109,`span`),kC(110,`Outlined styles`),hu(),kC(111,`
      `),hu(),kC(112,`
      `),cs(113,`c-card-body`),kC(114,`
        `),cs(115,`app-docs-example`,13),kC(116,`
          `),cs(117,`c-button-group`,14),kC(118,`
            `),cs(119,`button`,15),kC(120,`
              Left
            `),hu(),kC(121,`
            `),cs(122,`button`,15),kC(123,`
              Middle
            `),hu(),kC(124,`
            `),cs(125,`button`,15),kC(126,`
              Right
            `),hu(),kC(127,`
          `),hu(),kC(128,`
        `),hu(),kC(129,`
      `),hu(),kC(130,`
    `),hu(),kC(131,`
  `),hu(),kC(132,`
  `),cs(133,`c-col`,0),kC(134,`
    `),cs(135,`c-card`,2),kC(136,`
      `),cs(137,`c-card-header`),kC(138,`
        `),cs(139,`strong`),kC(140,`Angular Button Group`),hu(),kC(141,` `),cs(142,`span`),kC(143,`Checkbox and radio button groups`),hu(),kC(144,`
      `),hu(),kC(145,`
      `),cs(146,`c-card-body`),kC(147,`
        `),cs(148,`p`),kC(149,`
          Combine button-like checkbox and radio toggle buttons into a seamless looking button
          group.
        `),hu(),kC(150,`
        `),cs(151,`app-docs-example`,16),kC(152,`
          `),cs(153,`form`,17),kC(154,`
            `),cs(155,`c-button-group`,18),kC(156,`
              `),cs(157,`input`,19),Qw(),hu(),kC(158,`
              `),cs(159,`label`,20),Vm(`click`,function(){return a.setCheckBoxValue(`checkbox1`)}),kC(160,`Checkbox 1`),hu(),kC(161,`

              `),cs(162,`input`,21),Qw(),hu(),kC(163,`
              `),cs(164,`label`,20),Vm(`click`,function(){return a.setCheckBoxValue(`checkbox2`)}),kC(165,`Checkbox 2`),hu(),kC(166,`

              `),cs(167,`input`,22),Qw(),hu(),kC(168,`
              `),cs(169,`label`,20),Vm(`click`,function(){return a.setCheckBoxValue(`checkbox3`)}),kC(170,`Checkbox
                3`),hu(),kC(171,`
            `),hu(),kC(172,`
          `),hu(),kC(173,`
          `),Am(174,`br`,23),kC(175,`
        `),hu(),kC(176,`
        `),cs(177,`app-docs-example`,16),kC(178,`
          `),cs(179,`form`,17),kC(180,`
            `),cs(181,`c-button-group`,24),kC(182,`
              `),cs(183,`input`,25),Qw(),hu(),kC(184,`
              `),cs(185,`label`,20),Vm(`click`,function(){return a.setRadioValue(`Radio1`)}),kC(186,`Radio 1`),hu(),kC(187,`

              `),cs(188,`input`,26),Qw(),hu(),kC(189,`
              `),cs(190,`label`,20),Vm(`click`,function(){return a.setRadioValue(`Radio2`)}),kC(191,`Radio 2`),hu(),kC(192,`

              `),cs(193,`input`,27),Qw(),hu(),kC(194,`
              `),cs(195,`label`,20),Vm(`click`,function(){return a.setRadioValue(`Radio3`)}),kC(196,`Radio 3`),hu(),kC(197,`
            `),hu(),kC(198,`
          `),hu(),kC(199,`
        `),hu(),kC(200,`
      `),hu(),kC(201,`
    `),hu(),kC(202,`
  `),hu(),kC(203,`
  `),cs(204,`c-col`,0),kC(205,`
    `),cs(206,`c-card`,2),kC(207,`
      `),cs(208,`c-card-header`),kC(209,`
        `),cs(210,`strong`),kC(211,`Angular Button Group`),hu(),kC(212,` `),cs(213,`span`),kC(214,`Button toolbar`),hu(),kC(215,`
      `),hu(),kC(216,`
      `),cs(217,`c-card-body`),kC(218,`
        `),cs(219,`p`),kC(220,`
          Join sets of button groups into button toolbars for more complicated components. Use
          utility classes as needed to space out groups, buttons, and more.
        `),hu(),kC(221,`
        `),cs(222,`app-docs-example`,28),kC(223,`
          `),cs(224,`c-button-toolbar`,29),kC(225,`
            `),cs(226,`c-button-group`,30),kC(227,`
              `),cs(228,`button`,5),kC(229,`1`),hu(),kC(230,`
              `),cs(231,`button`,5),kC(232,`2`),hu(),kC(233,`
              `),cs(234,`button`,5),kC(235,`3`),hu(),kC(236,`
              `),cs(237,`button`,5),kC(238,`4`),hu(),kC(239,`
            `),hu(),kC(240,`
            `),cs(241,`c-button-group`,31),kC(242,`
              `),cs(243,`button`,32),kC(244,`5`),hu(),kC(245,`
              `),cs(246,`button`,32),kC(247,`6`),hu(),kC(248,`
              `),cs(249,`button`,32),kC(250,`7`),hu(),kC(251,`
            `),hu(),kC(252,`
            `),cs(253,`c-button-group`,33),kC(254,`
              `),cs(255,`button`,34),kC(256,`8`),hu(),kC(257,`
            `),hu(),kC(258,`
          `),hu(),kC(259,`
        `),hu(),kC(260,`
        `),cs(261,`p`),kC(262,`
          Feel free to combine input groups with button groups in your toolbars. Similar to the
          example above, you\u2019ll likely need some utilities through to space items correctly.
        `),hu(),kC(263,`
        `),cs(264,`app-docs-example`,28),kC(265,`
          `),cs(266,`c-button-toolbar`,35),kC(267,`
            `),cs(268,`c-button-group`,30),kC(269,`
              `),cs(270,`button`,36),kC(271,`
                1
              `),hu(),kC(272,`
              `),cs(273,`button`,36),kC(274,`
                2
              `),hu(),kC(275,`
              `),cs(276,`button`,36),kC(277,`
                3
              `),hu(),kC(278,`
              `),cs(279,`button`,36),kC(280,`
                4
              `),hu(),kC(281,`
            `),hu(),kC(282,`
            `),cs(283,`c-input-group`),kC(284,`
              `),cs(285,`span`,37),kC(286,`@`),hu(),kC(287,`
              `),Am(288,`input`,38),kC(289,`
            `),hu(),kC(290,`
          `),hu(),kC(291,`
          `),cs(292,`c-button-toolbar`,39),kC(293,`
            `),cs(294,`c-button-group`,30),kC(295,`
              `),cs(296,`button`,36),kC(297,`
                1
              `),hu(),kC(298,`
              `),cs(299,`button`,36),kC(300,`
                2
              `),hu(),kC(301,`
              `),cs(302,`button`,36),kC(303,`
                3
              `),hu(),kC(304,`
              `),cs(305,`button`,36),kC(306,`
                4
              `),hu(),kC(307,`
            `),hu(),kC(308,`
            `),cs(309,`c-input-group`),kC(310,`
              `),cs(311,`span`,37),kC(312,`@`),hu(),kC(313,`
              `),Am(314,`input`,38),kC(315,`
            `),hu(),kC(316,`
          `),hu(),kC(317,`
        `),hu(),kC(318,`
      `),hu(),kC(319,`
    `),hu(),kC(320,`
  `),hu(),kC(321,`
  `),cs(322,`c-col`,0),kC(323,`
    `),cs(324,`c-card`,2),kC(325,`
      `),cs(326,`c-card-header`),kC(327,`
        `),cs(328,`strong`),kC(329,`Angular Button Group`),hu(),kC(330,` `),cs(331,`span`),kC(332,`Sizing`),hu(),kC(333,`
      `),hu(),kC(334,`
      `),cs(335,`c-card-body`),kC(336,`
        `),cs(337,`p`),kC(338,`
          Alternatively, of implementing button sizing classes to each button in a group, set
          `),cs(339,`code`),kC(340,`size`),hu(),kC(341,` property to all `),cs(342,`code`),kC(343,`<c-button-group>`),hu(),kC(344,`'s, including
          each one when nesting multiple groups.
        `),hu(),kC(345,`
        `),cs(346,`app-docs-example`,40),kC(347,`
          `),cs(348,`c-button-group`,41),kC(349,`
            `),cs(350,`button`,42),kC(351,`
              Left
            `),hu(),kC(352,`
            `),cs(353,`button`,42),kC(354,`
              Middle
            `),hu(),kC(355,`
            `),cs(356,`button`,42),kC(357,`
              Right
            `),hu(),kC(358,`
          `),hu(),kC(359,`
          `),Am(360,`br`),kC(361,`
          `),cs(362,`c-button-group`,43),kC(363,`
            `),cs(364,`button`,42),kC(365,`
              Left
            `),hu(),kC(366,`
            `),cs(367,`button`,42),kC(368,`
              Middle
            `),hu(),kC(369,`
            `),cs(370,`button`,42),kC(371,`
              Right
            `),hu(),kC(372,`
          `),hu(),kC(373,`
          `),Am(374,`br`),kC(375,`
          `),cs(376,`c-button-group`,44),kC(377,`
            `),cs(378,`button`,42),kC(379,`
              Left
            `),hu(),kC(380,`
            `),cs(381,`button`,42),kC(382,`
              Middle
            `),hu(),kC(383,`
            `),cs(384,`button`,42),kC(385,`
              Right
            `),hu(),kC(386,`
          `),hu(),kC(387,`
        `),hu(),kC(388,`
      `),hu(),kC(389,`
    `),hu(),kC(390,`
  `),hu(),kC(391,`
  `),cs(392,`c-col`,0),kC(393,`
    `),cs(394,`c-card`,2),kC(395,`
      `),cs(396,`c-card-header`),kC(397,`
        `),cs(398,`strong`),kC(399,`Angular Button Group`),hu(),kC(400,` `),cs(401,`span`),kC(402,`Nesting`),hu(),kC(403,`
      `),hu(),kC(404,`
      `),cs(405,`c-card-body`),kC(406,`
        `),cs(407,`p`,45),kC(408,`
          Put a `),cs(409,`code`),kC(410,`<c-button-group>`),hu(),kC(411,` inside another
          `),cs(412,`code`),kC(413,`<c-button-group>`),hu(),kC(414,` when you need dropdown menus combined with a series
          of buttons.
        `),hu(),kC(415,`
        `),cs(416,`app-docs-example`,46),kC(417,`
          `),cs(418,`c-button-group`,47),kC(419,`
            `),cs(420,`button`,5),kC(421,`1`),hu(),kC(422,`
            `),cs(423,`button`,5),kC(424,`2`),hu(),kC(425,`
            `),cs(426,`c-dropdown`,48),kC(427,`
              `),cs(428,`button`,49),kC(429,`
                Dropdown
              `),hu(),kC(430,`
              `),cs(431,`ul`,50),kC(432,`
                `),cs(433,`li`)(434,`a`,51),kC(435,`Action`),hu()(),kC(436,`
                `),cs(437,`li`)(438,`a`,51),kC(439,`Another action`),hu()(),kC(440,`
                `),cs(441,`li`)(442,`a`,51),kC(443,`Something else here`),hu()(),kC(444,`
                `),Am(445,`li`,52),kC(446,`
                `),cs(447,`li`)(448,`a`,51),kC(449,`Separated link`),hu()(),kC(450,`
              `),hu(),kC(451,`
            `),hu(),kC(452,`
          `),hu(),kC(453,`
        `),hu(),kC(454,`
      `),hu(),kC(455,`
    `),hu(),kC(456,`
  `),hu(),kC(457,`
  `),cs(458,`c-col`,0),kC(459,`
    `),cs(460,`c-card`,2),kC(461,`
      `),cs(462,`c-card-header`),kC(463,`
        `),cs(464,`strong`),kC(465,`Angular Button Group`),hu(),kC(466,` `),cs(467,`span`),kC(468,`Vertical variation`),hu(),kC(469,`
      `),hu(),kC(470,`
      `),cs(471,`c-card-body`),kC(472,`
        `),cs(473,`p`,45),kC(474,`
          Create a set of buttons that appear vertically stacked rather than horizontally.
          `),cs(475,`strong`),kC(476,`Split button dropdowns are not supported here.`),hu(),kC(477,`
        `),hu(),kC(478,`
        `),cs(479,`app-docs-example`,53),kC(480,`
          `),cs(481,`c-button-group`,54),kC(482,`
            `),cs(483,`button`,55),kC(484,`Button`),hu(),kC(485,`
            `),cs(486,`button`,55),kC(487,`Button`),hu(),kC(488,`
            `),cs(489,`button`,55),kC(490,`Button`),hu(),kC(491,`
            `),cs(492,`button`,55),kC(493,`Button`),hu(),kC(494,`
            `),cs(495,`button`,55),kC(496,`Button`),hu(),kC(497,`
            `),cs(498,`button`,55),kC(499,`Button`),hu(),kC(500,`
            `),cs(501,`button`,55),kC(502,`Button`),hu(),kC(503,`
          `),hu(),kC(504,`
          `),Am(505,`br`),kC(506,`
        `),hu(),kC(507,`
        `),cs(508,`app-docs-example`,53),kC(509,`
          `),cs(510,`c-button-group`,54),kC(511,`
            `),cs(512,`button`,5),kC(513,`Button`),hu(),kC(514,`
            `),cs(515,`button`,5),kC(516,`Button`),hu(),kC(517,`
            `),cs(518,`c-dropdown`,48),kC(519,`
              `),cs(520,`button`,49),kC(521,`
                Dropdown
              `),hu(),kC(522,`
              `),cs(523,`ul`,50),kC(524,`
                `),cs(525,`li`)(526,`a`,51),kC(527,`Action`),hu()(),kC(528,`
                `),cs(529,`li`)(530,`a`,51),kC(531,`Another action`),hu()(),kC(532,`
                `),cs(533,`li`)(534,`a`,51),kC(535,`Something else here`),hu()(),kC(536,`
                `),Am(537,`li`,52),kC(538,`
                `),cs(539,`li`)(540,`a`,51),kC(541,`Separated link`),hu()(),kC(542,`
              `),hu(),kC(543,`
            `),hu(),kC(544,`
            `),cs(545,`button`,5),kC(546,`Button`),hu(),kC(547,`
            `),cs(548,`button`,5),kC(549,`Button`),hu(),kC(550,`
            `),cs(551,`c-dropdown`,48),kC(552,`
              `),cs(553,`button`,49),kC(554,`
                Dropdown
              `),hu(),kC(555,`
              `),cs(556,`ul`,50),kC(557,`
                `),cs(558,`li`)(559,`a`,51),kC(560,`Action`),hu()(),kC(561,`
                `),cs(562,`li`)(563,`a`,51),kC(564,`Another action`),hu()(),kC(565,`
                `),cs(566,`li`)(567,`a`,51),kC(568,`Something else here`),hu()(),kC(569,`
                `),Am(570,`li`,52),kC(571,`
                `),cs(572,`li`)(573,`a`,51),kC(574,`Separated link`),hu()(),kC(575,`
              `),hu(),kC(576,`
            `),hu(),kC(577,`
            `),cs(578,`c-dropdown`,56),kC(579,`
              `),cs(580,`button`,49),kC(581,`
                Dropdown
              `),hu(),kC(582,`
              `),cs(583,`ul`,57),kC(584,`
                `),cs(585,`li`)(586,`a`,51),kC(587,`Action`),hu()(),kC(588,`
                `),cs(589,`li`)(590,`a`,51),kC(591,`Another action`),hu()(),kC(592,`
                `),cs(593,`li`)(594,`a`,51),kC(595,`Something else here`),hu()(),kC(596,`
                `),Am(597,`li`,52),kC(598,`
                `),cs(599,`li`)(600,`a`,51),kC(601,`Separated link`),hu()(),kC(602,`
              `),hu(),kC(603,`
            `),hu(),kC(604,`
            `),cs(605,`c-dropdown`,48),kC(606,`
              `),cs(607,`button`,49),kC(608,`
                Dropdown
              `),hu(),kC(609,`
              `),cs(610,`ul`,50),kC(611,`
                `),cs(612,`li`)(613,`a`,51),kC(614,`Action`),hu()(),kC(615,`
                `),cs(616,`li`)(617,`a`,51),kC(618,`Another action`),hu()(),kC(619,`
                `),cs(620,`li`)(621,`a`,51),kC(622,`Something else here`),hu()(),kC(623,`
                `),Am(624,`li`,52),kC(625,`
                `),cs(626,`li`)(627,`a`,51),kC(628,`Separated link`),hu()(),kC(629,`
              `),hu(),kC(630,`
            `),hu(),kC(631,`
          `),hu(),kC(632,`
        `),hu(),kC(633,`
        `),cs(634,`app-docs-example`,53),kC(635,`
          `),cs(636,`form`,17),kC(637,`
            `),cs(638,`c-button-group`,54),kC(639,`
              `),cs(640,`input`,25),Qw(),hu(),kC(641,`
              `),cs(642,`label`,58),Vm(`click`,function(){return a.setRadioValue(`Radio1`)}),kC(643,`Radio 1`),hu(),kC(644,`

              `),cs(645,`input`,26),Qw(),hu(),kC(646,`
              `),cs(647,`label`,58),Vm(`click`,function(){return a.setRadioValue(`Radio2`)}),kC(648,`Radio 2`),hu(),kC(649,`

              `),cs(650,`input`,27),Qw(),hu(),kC(651,`
              `),cs(652,`label`,58),Vm(`click`,function(){return a.setRadioValue(`Radio3`)}),kC(653,`Radio
                3`),hu(),kC(654,`
            `),hu(),kC(655,`
          `),hu(),kC(656,`
        `),hu(),kC(657,`
      `),hu(),kC(658,`
    `),hu(),kC(659,`
  `),hu(),kC(660,`
`),hu()),s&2&&(pw(53),xm(`active`,!0)(`routerLink`,zC(30,l)),pw(3),xm(`routerLink`,zC(31,l)),pw(3),xm(`routerLink`,zC(32,l)),pw(94),xm(`formGroup`,a.formCheck1),pw(4),Zw(),pw(5),Zw(),pw(5),Zw(),pw(12),xm(`formGroup`,a.formRadio1),pw(4),Zw(),pw(5),Zw(),pw(5),Zw(),pw(241),xm(`routerLink`,zC(33,l)),pw(4),xm(`routerLink`,zC(34,l)),pw(4),xm(`routerLink`,zC(35,l)),pw(6),xm(`routerLink`,zC(36,l)),pw(33),xm(`vertical`,!0),pw(29),xm(`vertical`,!0),pw(16),xm(`routerLink`,zC(37,l)),pw(4),xm(`routerLink`,zC(38,l)),pw(4),xm(`routerLink`,zC(39,l)),pw(6),xm(`routerLink`,zC(40,l)),pw(19),xm(`routerLink`,zC(41,l)),pw(4),xm(`routerLink`,zC(42,l)),pw(4),xm(`routerLink`,zC(43,l)),pw(6),xm(`routerLink`,zC(44,l)),pw(13),xm(`routerLink`,zC(45,l)),pw(4),xm(`routerLink`,zC(46,l)),pw(4),xm(`routerLink`,zC(47,l)),pw(6),xm(`routerLink`,zC(48,l)),pw(13),xm(`routerLink`,zC(49,l)),pw(4),xm(`routerLink`,zC(50,l)),pw(4),xm(`routerLink`,zC(51,l)),pw(6),xm(`routerLink`,zC(52,l)),pw(9),xm(`formGroup`,a.formRadio1),pw(2),xm(`vertical`,!0),pw(2),Zw(),pw(5),Zw(),pw(5),Zw())},dependencies:[X2,T1,Io,i1,xo,$,w2,Fr,fi,Yu,JE,eo,ZS,PM,bl,QC,$u,Wu,Q0,I2,W2,K2,ed,cn,_i,Qn,q0,l2,c],encapsulation:2})}};export{X as ButtonGroupsComponent};