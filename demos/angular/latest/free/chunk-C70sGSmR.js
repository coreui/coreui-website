import{t as E}from"./chunk-BLt3FQsT.js";import{t as c}from"./chunk-CXdC_GaG.js";import{$r as nH,B as Ile,Bt as S,Ct as PH,Di as sU,Dt as Q1,Gi as ute,Gr as lte,Gt as U,It as RU,Ot as Qa,Q as Kae,Qr as mte,Rn as ate,Ti as rx,Tr as hte,Ui as ule,Vt as Sle,Xt as VH,Yn as dU,Z as K1,Zi as vx,_r as gle,_t as Oe,bt as Op,en as Wae,er as dte,f as CN,fi as pe,gi as qH,h as Ce,i as A,it as L,ji as ste,lt as Mle,pn as Ya,ri as nx,si as oi,ui as p,vr as gn,xt as P,zi as tx}from"./main-R4IOPQFF.js";var l=()=>[];var X=class S$1{constructor(){this.formBuilder=p(hte);this.formCheck1=this.formBuilder.group({checkbox1:!1,checkbox2:!1,checkbox3:!1});this.formRadio1=new lte({radio1:new ute(`Radio1`)})}setCheckBoxValue(p){let s=this.formCheck1.get(p)?.value,a=this.formCheck1.value;a[p]=!s,this.formCheck1.setValue(a)}setRadioValue(p){this.formRadio1.setValue({radio1:p})}static{this.ɵfac=function(s){return new(s||S$1)}}static{this.ɵcmp=A({type:S$1,selectors:[[`app-button-groups`]],decls:661,vars:53,consts:[[`xs`,`12`],[`href`,`components/button-group`,`title`,`Button Group`],[1,`mb-4`],[`href`,`components/button-group`],[`aria-label`,`Basic example`,`role`,`group`],[`cButton`,``,`color`,`primary`],[`cButton`,``,`color`,`primary`,3,`active`,`routerLink`],[`cButton`,``,`color`,`primary`,3,`routerLink`],[`href`,`components/button-group#mixed-styles`],[`aria-label`,`Basic mixed styles example`,`role`,`group`],[`cButton`,``,`color`,`danger`],[`cButton`,``,`color`,`warning`],[`cButton`,``,`color`,`success`],[`href`,`components/button-group#outlined-styles`],[`aria-label`,`Basic outlined example`,`role`,`group`],[`cButton`,``,`color`,`primary`,`variant`,`outline`],[`href`,`components/button-group#checkbox-and-radio-button-groups`],[3,`formGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[1,`mb-3`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`href`,`components/button-group#button-toolbar`],[`aria-label`,`Toolbar with button groups`,`role`,`group`],[`aria-label`,`First group`,`role`,`group`,1,`me-2`],[`aria-label`,`Second group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`secondary`],[`aria-label`,`Third group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`info`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`mb-3`],[`cButton`,``,`color`,`secondary`,`variant`,`outline`],[`cInputGroupText`,``],[`aria-describedby`,`btnGroupAddon`,`aria-label`,`Input group example`,`cFormControl`,``,`placeholder`,`Input group example`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`justify-content-between`],[`href`,`components/button-group#sizing`],[`aria-label`,`Large button group`,`role`,`group`,`size`,`lg`,1,`m-1`],[`cButton`,``,`color`,`dark`,`variant`,`outline`],[`aria-label`,`Default button group`,`role`,`group`,1,`m-1`],[`aria-label`,`Small button group`,`role`,`group`,`size`,`sm`,1,`m-1`],[1,`text-body-secondary`,`small`],[`href`,`components/button-group#nesting`],[`aria-label`,`Button group with nested dropdown`,`role`,`group`],[`variant`,`btn-group`],[`cButton`,``,`cDropdownToggle`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`cDropdownDivider`,``],[`href`,`components/button-group/#vertical-variation`],[`aria-label`,`Vertical button group`,`role`,`group`,3,`vertical`],[`cButton`,``,`color`,`dark`],[`placement`,`right-start`,`variant`,`btn-group`],[`cDropdownMenu`,``,`dark`,``],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`variant`,`outline`,3,`click`]],template:function(s,a){s&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Oe(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Button Group`),L(),Ce(12,` `),P(13,`span`),Ce(14,`Basic example`),L(),Ce(15,`
      `),L(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`),Ce(20,`
          Wrap a series of `),P(21,`code`),Ce(22,`<CButton>`),L(),Ce(23,` components in
          `),P(24,`code`),Ce(25,`<c-button-group>`),L(),Ce(26,`.
        `),L(),Ce(27,`
        `),P(28,`app-docs-example`,3),Ce(29,`
          `),P(30,`c-button-group`,4),Ce(31,`
            `),P(32,`button`,5),Ce(33,`Left`),L(),Ce(34,`
            `),P(35,`button`,5),Ce(36,`Middle`),L(),Ce(37,`
            `),P(38,`button`,5),Ce(39,`Right`),L(),Ce(40,`
          `),L(),Ce(41,`
        `),L(),Ce(42,`
        `),P(43,`p`),Ce(44,`
          These classes can also be added to groups of links, as an alternative to the
          `),P(45,`code`),Ce(46,`<CNav>`),L(),Ce(47,` components.
        `),L(),Ce(48,`
        `),P(49,`app-docs-example`,3),Ce(50,`
          `),P(51,`c-button-group`),Ce(52,`
            `),P(53,`a`,6),Ce(54,`
              Active link
            `),L(),Ce(55,`
            `),P(56,`a`,7),Ce(57,`
              Link
            `),L(),Ce(58,`
            `),P(59,`a`,7),Ce(60,`
              Link
            `),L(),Ce(61,`
          `),L(),Ce(62,`
        `),L(),Ce(63,`
      `),L(),Ce(64,`
    `),L(),Ce(65,`
  `),L(),Ce(66,`
  `),P(67,`c-col`,0),Ce(68,`
    `),P(69,`c-card`,2),Ce(70,`
      `),P(71,`c-card-header`),Ce(72,`
        `),P(73,`strong`),Ce(74,`Angular Button Group`),L(),Ce(75,` `),P(76,`span`),Ce(77,`Mixed styles`),L(),Ce(78,`
      `),L(),Ce(79,`
      `),P(80,`c-card-body`),Ce(81,`
        `),P(82,`app-docs-example`,8),Ce(83,`
          `),P(84,`c-button-group`,9),Ce(85,`
            `),P(86,`button`,10),Ce(87,`Left`),L(),Ce(88,`
            `),P(89,`button`,11),Ce(90,`Middle`),L(),Ce(91,`
            `),P(92,`button`,12),Ce(93,`Right`),L(),Ce(94,`
          `),L(),Ce(95,`
        `),L(),Ce(96,`
      `),L(),Ce(97,`
    `),L(),Ce(98,`
  `),L(),Ce(99,`
  `),P(100,`c-col`,0),Ce(101,`
    `),P(102,`c-card`,2),Ce(103,`
      `),P(104,`c-card-header`),Ce(105,`
        `),P(106,`strong`),Ce(107,`Angular Button Group`),L(),Ce(108,` `),P(109,`span`),Ce(110,`Outlined styles`),L(),Ce(111,`
      `),L(),Ce(112,`
      `),P(113,`c-card-body`),Ce(114,`
        `),P(115,`app-docs-example`,13),Ce(116,`
          `),P(117,`c-button-group`,14),Ce(118,`
            `),P(119,`button`,15),Ce(120,`
              Left
            `),L(),Ce(121,`
            `),P(122,`button`,15),Ce(123,`
              Middle
            `),L(),Ce(124,`
            `),P(125,`button`,15),Ce(126,`
              Right
            `),L(),Ce(127,`
          `),L(),Ce(128,`
        `),L(),Ce(129,`
      `),L(),Ce(130,`
    `),L(),Ce(131,`
  `),L(),Ce(132,`
  `),P(133,`c-col`,0),Ce(134,`
    `),P(135,`c-card`,2),Ce(136,`
      `),P(137,`c-card-header`),Ce(138,`
        `),P(139,`strong`),Ce(140,`Angular Button Group`),L(),Ce(141,` `),P(142,`span`),Ce(143,`Checkbox and radio button groups`),L(),Ce(144,`
      `),L(),Ce(145,`
      `),P(146,`c-card-body`),Ce(147,`
        `),P(148,`p`),Ce(149,`
          Combine button-like checkbox and radio toggle buttons into a seamless looking button
          group.
        `),L(),Ce(150,`
        `),P(151,`app-docs-example`,16),Ce(152,`
          `),P(153,`form`,17),Ce(154,`
            `),P(155,`c-button-group`,18),Ce(156,`
              `),P(157,`input`,19),K1(),L(),Ce(158,`
              `),P(159,`label`,20),pe(`click`,function(){return a.setCheckBoxValue(`checkbox1`)}),Ce(160,`Checkbox 1`),L(),Ce(161,`

              `),P(162,`input`,21),K1(),L(),Ce(163,`
              `),P(164,`label`,20),pe(`click`,function(){return a.setCheckBoxValue(`checkbox2`)}),Ce(165,`Checkbox 2`),L(),Ce(166,`

              `),P(167,`input`,22),K1(),L(),Ce(168,`
              `),P(169,`label`,20),pe(`click`,function(){return a.setCheckBoxValue(`checkbox3`)}),Ce(170,`Checkbox
                3`),L(),Ce(171,`
            `),L(),Ce(172,`
          `),L(),Ce(173,`
          `),Oe(174,`br`,23),Ce(175,`
        `),L(),Ce(176,`
        `),P(177,`app-docs-example`,16),Ce(178,`
          `),P(179,`form`,17),Ce(180,`
            `),P(181,`c-button-group`,24),Ce(182,`
              `),P(183,`input`,25),K1(),L(),Ce(184,`
              `),P(185,`label`,20),pe(`click`,function(){return a.setRadioValue(`Radio1`)}),Ce(186,`Radio 1`),L(),Ce(187,`

              `),P(188,`input`,26),K1(),L(),Ce(189,`
              `),P(190,`label`,20),pe(`click`,function(){return a.setRadioValue(`Radio2`)}),Ce(191,`Radio 2`),L(),Ce(192,`

              `),P(193,`input`,27),K1(),L(),Ce(194,`
              `),P(195,`label`,20),pe(`click`,function(){return a.setRadioValue(`Radio3`)}),Ce(196,`Radio 3`),L(),Ce(197,`
            `),L(),Ce(198,`
          `),L(),Ce(199,`
        `),L(),Ce(200,`
      `),L(),Ce(201,`
    `),L(),Ce(202,`
  `),L(),Ce(203,`
  `),P(204,`c-col`,0),Ce(205,`
    `),P(206,`c-card`,2),Ce(207,`
      `),P(208,`c-card-header`),Ce(209,`
        `),P(210,`strong`),Ce(211,`Angular Button Group`),L(),Ce(212,` `),P(213,`span`),Ce(214,`Button toolbar`),L(),Ce(215,`
      `),L(),Ce(216,`
      `),P(217,`c-card-body`),Ce(218,`
        `),P(219,`p`),Ce(220,`
          Join sets of button groups into button toolbars for more complicated components. Use
          utility classes as needed to space out groups, buttons, and more.
        `),L(),Ce(221,`
        `),P(222,`app-docs-example`,28),Ce(223,`
          `),P(224,`c-button-toolbar`,29),Ce(225,`
            `),P(226,`c-button-group`,30),Ce(227,`
              `),P(228,`button`,5),Ce(229,`1`),L(),Ce(230,`
              `),P(231,`button`,5),Ce(232,`2`),L(),Ce(233,`
              `),P(234,`button`,5),Ce(235,`3`),L(),Ce(236,`
              `),P(237,`button`,5),Ce(238,`4`),L(),Ce(239,`
            `),L(),Ce(240,`
            `),P(241,`c-button-group`,31),Ce(242,`
              `),P(243,`button`,32),Ce(244,`5`),L(),Ce(245,`
              `),P(246,`button`,32),Ce(247,`6`),L(),Ce(248,`
              `),P(249,`button`,32),Ce(250,`7`),L(),Ce(251,`
            `),L(),Ce(252,`
            `),P(253,`c-button-group`,33),Ce(254,`
              `),P(255,`button`,34),Ce(256,`8`),L(),Ce(257,`
            `),L(),Ce(258,`
          `),L(),Ce(259,`
        `),L(),Ce(260,`
        `),P(261,`p`),Ce(262,`
          Feel free to combine input groups with button groups in your toolbars. Similar to the
          example above, you\u2019ll likely need some utilities through to space items correctly.
        `),L(),Ce(263,`
        `),P(264,`app-docs-example`,28),Ce(265,`
          `),P(266,`c-button-toolbar`,35),Ce(267,`
            `),P(268,`c-button-group`,30),Ce(269,`
              `),P(270,`button`,36),Ce(271,`
                1
              `),L(),Ce(272,`
              `),P(273,`button`,36),Ce(274,`
                2
              `),L(),Ce(275,`
              `),P(276,`button`,36),Ce(277,`
                3
              `),L(),Ce(278,`
              `),P(279,`button`,36),Ce(280,`
                4
              `),L(),Ce(281,`
            `),L(),Ce(282,`
            `),P(283,`c-input-group`),Ce(284,`
              `),P(285,`span`,37),Ce(286,`@`),L(),Ce(287,`
              `),Oe(288,`input`,38),Ce(289,`
            `),L(),Ce(290,`
          `),L(),Ce(291,`
          `),P(292,`c-button-toolbar`,39),Ce(293,`
            `),P(294,`c-button-group`,30),Ce(295,`
              `),P(296,`button`,36),Ce(297,`
                1
              `),L(),Ce(298,`
              `),P(299,`button`,36),Ce(300,`
                2
              `),L(),Ce(301,`
              `),P(302,`button`,36),Ce(303,`
                3
              `),L(),Ce(304,`
              `),P(305,`button`,36),Ce(306,`
                4
              `),L(),Ce(307,`
            `),L(),Ce(308,`
            `),P(309,`c-input-group`),Ce(310,`
              `),P(311,`span`,37),Ce(312,`@`),L(),Ce(313,`
              `),Oe(314,`input`,38),Ce(315,`
            `),L(),Ce(316,`
          `),L(),Ce(317,`
        `),L(),Ce(318,`
      `),L(),Ce(319,`
    `),L(),Ce(320,`
  `),L(),Ce(321,`
  `),P(322,`c-col`,0),Ce(323,`
    `),P(324,`c-card`,2),Ce(325,`
      `),P(326,`c-card-header`),Ce(327,`
        `),P(328,`strong`),Ce(329,`Angular Button Group`),L(),Ce(330,` `),P(331,`span`),Ce(332,`Sizing`),L(),Ce(333,`
      `),L(),Ce(334,`
      `),P(335,`c-card-body`),Ce(336,`
        `),P(337,`p`),Ce(338,`
          Alternatively, of implementing button sizing classes to each button in a group, set
          `),P(339,`code`),Ce(340,`size`),L(),Ce(341,` property to all `),P(342,`code`),Ce(343,`<c-button-group>`),L(),Ce(344,`'s, including
          each one when nesting multiple groups.
        `),L(),Ce(345,`
        `),P(346,`app-docs-example`,40),Ce(347,`
          `),P(348,`c-button-group`,41),Ce(349,`
            `),P(350,`button`,42),Ce(351,`
              Left
            `),L(),Ce(352,`
            `),P(353,`button`,42),Ce(354,`
              Middle
            `),L(),Ce(355,`
            `),P(356,`button`,42),Ce(357,`
              Right
            `),L(),Ce(358,`
          `),L(),Ce(359,`
          `),Oe(360,`br`),Ce(361,`
          `),P(362,`c-button-group`,43),Ce(363,`
            `),P(364,`button`,42),Ce(365,`
              Left
            `),L(),Ce(366,`
            `),P(367,`button`,42),Ce(368,`
              Middle
            `),L(),Ce(369,`
            `),P(370,`button`,42),Ce(371,`
              Right
            `),L(),Ce(372,`
          `),L(),Ce(373,`
          `),Oe(374,`br`),Ce(375,`
          `),P(376,`c-button-group`,44),Ce(377,`
            `),P(378,`button`,42),Ce(379,`
              Left
            `),L(),Ce(380,`
            `),P(381,`button`,42),Ce(382,`
              Middle
            `),L(),Ce(383,`
            `),P(384,`button`,42),Ce(385,`
              Right
            `),L(),Ce(386,`
          `),L(),Ce(387,`
        `),L(),Ce(388,`
      `),L(),Ce(389,`
    `),L(),Ce(390,`
  `),L(),Ce(391,`
  `),P(392,`c-col`,0),Ce(393,`
    `),P(394,`c-card`,2),Ce(395,`
      `),P(396,`c-card-header`),Ce(397,`
        `),P(398,`strong`),Ce(399,`Angular Button Group`),L(),Ce(400,` `),P(401,`span`),Ce(402,`Nesting`),L(),Ce(403,`
      `),L(),Ce(404,`
      `),P(405,`c-card-body`),Ce(406,`
        `),P(407,`p`,45),Ce(408,`
          Put a `),P(409,`code`),Ce(410,`<c-button-group>`),L(),Ce(411,` inside another
          `),P(412,`code`),Ce(413,`<c-button-group>`),L(),Ce(414,` when you need dropdown menus combined with a series
          of buttons.
        `),L(),Ce(415,`
        `),P(416,`app-docs-example`,46),Ce(417,`
          `),P(418,`c-button-group`,47),Ce(419,`
            `),P(420,`button`,5),Ce(421,`1`),L(),Ce(422,`
            `),P(423,`button`,5),Ce(424,`2`),L(),Ce(425,`
            `),P(426,`c-dropdown`,48),Ce(427,`
              `),P(428,`button`,49),Ce(429,`
                Dropdown
              `),L(),Ce(430,`
              `),P(431,`ul`,50),Ce(432,`
                `),P(433,`li`)(434,`a`,51),Ce(435,`Action`),L()(),Ce(436,`
                `),P(437,`li`)(438,`a`,51),Ce(439,`Another action`),L()(),Ce(440,`
                `),P(441,`li`)(442,`a`,51),Ce(443,`Something else here`),L()(),Ce(444,`
                `),Oe(445,`li`,52),Ce(446,`
                `),P(447,`li`)(448,`a`,51),Ce(449,`Separated link`),L()(),Ce(450,`
              `),L(),Ce(451,`
            `),L(),Ce(452,`
          `),L(),Ce(453,`
        `),L(),Ce(454,`
      `),L(),Ce(455,`
    `),L(),Ce(456,`
  `),L(),Ce(457,`
  `),P(458,`c-col`,0),Ce(459,`
    `),P(460,`c-card`,2),Ce(461,`
      `),P(462,`c-card-header`),Ce(463,`
        `),P(464,`strong`),Ce(465,`Angular Button Group`),L(),Ce(466,` `),P(467,`span`),Ce(468,`Vertical variation`),L(),Ce(469,`
      `),L(),Ce(470,`
      `),P(471,`c-card-body`),Ce(472,`
        `),P(473,`p`,45),Ce(474,`
          Create a set of buttons that appear vertically stacked rather than horizontally.
          `),P(475,`strong`),Ce(476,`Split button dropdowns are not supported here.`),L(),Ce(477,`
        `),L(),Ce(478,`
        `),P(479,`app-docs-example`,53),Ce(480,`
          `),P(481,`c-button-group`,54),Ce(482,`
            `),P(483,`button`,55),Ce(484,`Button`),L(),Ce(485,`
            `),P(486,`button`,55),Ce(487,`Button`),L(),Ce(488,`
            `),P(489,`button`,55),Ce(490,`Button`),L(),Ce(491,`
            `),P(492,`button`,55),Ce(493,`Button`),L(),Ce(494,`
            `),P(495,`button`,55),Ce(496,`Button`),L(),Ce(497,`
            `),P(498,`button`,55),Ce(499,`Button`),L(),Ce(500,`
            `),P(501,`button`,55),Ce(502,`Button`),L(),Ce(503,`
          `),L(),Ce(504,`
          `),Oe(505,`br`),Ce(506,`
        `),L(),Ce(507,`
        `),P(508,`app-docs-example`,53),Ce(509,`
          `),P(510,`c-button-group`,54),Ce(511,`
            `),P(512,`button`,5),Ce(513,`Button`),L(),Ce(514,`
            `),P(515,`button`,5),Ce(516,`Button`),L(),Ce(517,`
            `),P(518,`c-dropdown`,48),Ce(519,`
              `),P(520,`button`,49),Ce(521,`
                Dropdown
              `),L(),Ce(522,`
              `),P(523,`ul`,50),Ce(524,`
                `),P(525,`li`)(526,`a`,51),Ce(527,`Action`),L()(),Ce(528,`
                `),P(529,`li`)(530,`a`,51),Ce(531,`Another action`),L()(),Ce(532,`
                `),P(533,`li`)(534,`a`,51),Ce(535,`Something else here`),L()(),Ce(536,`
                `),Oe(537,`li`,52),Ce(538,`
                `),P(539,`li`)(540,`a`,51),Ce(541,`Separated link`),L()(),Ce(542,`
              `),L(),Ce(543,`
            `),L(),Ce(544,`
            `),P(545,`button`,5),Ce(546,`Button`),L(),Ce(547,`
            `),P(548,`button`,5),Ce(549,`Button`),L(),Ce(550,`
            `),P(551,`c-dropdown`,48),Ce(552,`
              `),P(553,`button`,49),Ce(554,`
                Dropdown
              `),L(),Ce(555,`
              `),P(556,`ul`,50),Ce(557,`
                `),P(558,`li`)(559,`a`,51),Ce(560,`Action`),L()(),Ce(561,`
                `),P(562,`li`)(563,`a`,51),Ce(564,`Another action`),L()(),Ce(565,`
                `),P(566,`li`)(567,`a`,51),Ce(568,`Something else here`),L()(),Ce(569,`
                `),Oe(570,`li`,52),Ce(571,`
                `),P(572,`li`)(573,`a`,51),Ce(574,`Separated link`),L()(),Ce(575,`
              `),L(),Ce(576,`
            `),L(),Ce(577,`
            `),P(578,`c-dropdown`,56),Ce(579,`
              `),P(580,`button`,49),Ce(581,`
                Dropdown
              `),L(),Ce(582,`
              `),P(583,`ul`,57),Ce(584,`
                `),P(585,`li`)(586,`a`,51),Ce(587,`Action`),L()(),Ce(588,`
                `),P(589,`li`)(590,`a`,51),Ce(591,`Another action`),L()(),Ce(592,`
                `),P(593,`li`)(594,`a`,51),Ce(595,`Something else here`),L()(),Ce(596,`
                `),Oe(597,`li`,52),Ce(598,`
                `),P(599,`li`)(600,`a`,51),Ce(601,`Separated link`),L()(),Ce(602,`
              `),L(),Ce(603,`
            `),L(),Ce(604,`
            `),P(605,`c-dropdown`,48),Ce(606,`
              `),P(607,`button`,49),Ce(608,`
                Dropdown
              `),L(),Ce(609,`
              `),P(610,`ul`,50),Ce(611,`
                `),P(612,`li`)(613,`a`,51),Ce(614,`Action`),L()(),Ce(615,`
                `),P(616,`li`)(617,`a`,51),Ce(618,`Another action`),L()(),Ce(619,`
                `),P(620,`li`)(621,`a`,51),Ce(622,`Something else here`),L()(),Ce(623,`
                `),Oe(624,`li`,52),Ce(625,`
                `),P(626,`li`)(627,`a`,51),Ce(628,`Separated link`),L()(),Ce(629,`
              `),L(),Ce(630,`
            `),L(),Ce(631,`
          `),L(),Ce(632,`
        `),L(),Ce(633,`
        `),P(634,`app-docs-example`,53),Ce(635,`
          `),P(636,`form`,17),Ce(637,`
            `),P(638,`c-button-group`,54),Ce(639,`
              `),P(640,`input`,25),K1(),L(),Ce(641,`
              `),P(642,`label`,58),pe(`click`,function(){return a.setRadioValue(`Radio1`)}),Ce(643,`Radio 1`),L(),Ce(644,`

              `),P(645,`input`,26),K1(),L(),Ce(646,`
              `),P(647,`label`,58),pe(`click`,function(){return a.setRadioValue(`Radio2`)}),Ce(648,`Radio 2`),L(),Ce(649,`

              `),P(650,`input`,27),K1(),L(),Ce(651,`
              `),P(652,`label`,58),pe(`click`,function(){return a.setRadioValue(`Radio3`)}),Ce(653,`Radio
                3`),L(),Ce(654,`
            `),L(),Ce(655,`
          `),L(),Ce(656,`
        `),L(),Ce(657,`
      `),L(),Ce(658,`
    `),L(),Ce(659,`
  `),L(),Ce(660,`
`),L()),s&2&&(S(53),U(`active`,!0)(`routerLink`,gn(30,l)),S(3),U(`routerLink`,gn(31,l)),S(3),U(`routerLink`,gn(32,l)),S(94),U(`formGroup`,a.formCheck1),S(4),Q1(),S(5),Q1(),S(5),Q1(),S(12),U(`formGroup`,a.formRadio1),S(4),Q1(),S(5),Q1(),S(5),Q1(),S(241),U(`routerLink`,gn(33,l)),S(4),U(`routerLink`,gn(34,l)),S(4),U(`routerLink`,gn(35,l)),S(6),U(`routerLink`,gn(36,l)),S(33),U(`vertical`,!0),S(29),U(`vertical`,!0),S(16),U(`routerLink`,gn(37,l)),S(4),U(`routerLink`,gn(38,l)),S(4),U(`routerLink`,gn(39,l)),S(6),U(`routerLink`,gn(40,l)),S(19),U(`routerLink`,gn(41,l)),S(4),U(`routerLink`,gn(42,l)),S(4),U(`routerLink`,gn(43,l)),S(6),U(`routerLink`,gn(44,l)),S(13),U(`routerLink`,gn(45,l)),S(4),U(`routerLink`,gn(46,l)),S(4),U(`routerLink`,gn(47,l)),S(6),U(`routerLink`,gn(48,l)),S(13),U(`routerLink`,gn(49,l)),S(4),U(`routerLink`,gn(50,l)),S(4),U(`routerLink`,gn(51,l)),S(6),U(`routerLink`,gn(52,l)),S(9),U(`formGroup`,a.formRadio1),S(2),U(`vertical`,!0),S(2),Q1(),S(5),Q1(),S(5),Q1())},dependencies:[Sle,RU,Ya,dU,Qa,E,Wae,sU,oi,mte,dte,CN,nH,VH,ste,ate,PH,qH,rx,Kae,Ile,Mle,gle,vx,tx,Op,nx,ule,c],encapsulation:2})}};export{X as ButtonGroupsComponent};