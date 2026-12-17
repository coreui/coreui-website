import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{$i as vle,Ar as jH,C as Dte,Cn as Za,Cr as h,E as Ele,Er as hte,Ki as ui,Lr as kU,Mn as _le,Ot as P,Pt as Qae,Sr as gte,Tt as Op,Wr as lU,Yi as ux,Yn as ce,Zn as cx,a as A,ar as eF,cn as X1,dn as Xa,ea as vn,fi as oH,gt as Mx,h as Ce,hr as fle,ht as Mte,in as WH,ir as dx,l as B,ma as yte,n as $H,na as w,o as AN,oa as wle,t as $,ta as vte,vi as pU,vn as Yae,xi as pte,zt as Re}from"./main-ZNGSRLVT.js";var l=()=>[];var X=class S{constructor(){this.formBuilder=h(Dte);this.formCheck1=this.formBuilder.group({checkbox1:!1,checkbox2:!1,checkbox3:!1});this.formRadio1=new gte({radio1:new vte(`Radio1`)})}setCheckBoxValue(p){let s=this.formCheck1.get(p)?.value,a=this.formCheck1.value;a[p]=!s,this.formCheck1.setValue(a)}setRadioValue(p){this.formRadio1.setValue({radio1:p})}static{this.ɵfac=function(s){return new(s||S)}}static{this.ɵcmp=A({type:S,selectors:[[`app-button-groups`]],decls:661,vars:53,consts:[[`xs`,`12`],[`href`,`components/button-group`,`title`,`Button Group`],[1,`mb-4`],[`href`,`components/button-group`],[`aria-label`,`Basic example`,`role`,`group`],[`cButton`,``,`color`,`primary`],[`cButton`,``,`color`,`primary`,3,`active`,`routerLink`],[`cButton`,``,`color`,`primary`,3,`routerLink`],[`href`,`components/button-group#mixed-styles`],[`aria-label`,`Basic mixed styles example`,`role`,`group`],[`cButton`,``,`color`,`danger`],[`cButton`,``,`color`,`warning`],[`cButton`,``,`color`,`success`],[`href`,`components/button-group#outlined-styles`],[`aria-label`,`Basic outlined example`,`role`,`group`],[`cButton`,``,`color`,`primary`,`variant`,`outline`],[`href`,`components/button-group#checkbox-and-radio-button-groups`],[3,`formGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[1,`mb-3`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`href`,`components/button-group#button-toolbar`],[`aria-label`,`Toolbar with button groups`,`role`,`group`],[`aria-label`,`First group`,`role`,`group`,1,`me-2`],[`aria-label`,`Second group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`secondary`],[`aria-label`,`Third group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`info`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`mb-3`],[`cButton`,``,`color`,`secondary`,`variant`,`outline`],[`cInputGroupText`,``],[`aria-describedby`,`btnGroupAddon`,`aria-label`,`Input group example`,`cFormControl`,``,`placeholder`,`Input group example`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`justify-content-between`],[`href`,`components/button-group#sizing`],[`aria-label`,`Large button group`,`role`,`group`,`size`,`lg`,1,`m-1`],[`cButton`,``,`color`,`dark`,`variant`,`outline`],[`aria-label`,`Default button group`,`role`,`group`,1,`m-1`],[`aria-label`,`Small button group`,`role`,`group`,`size`,`sm`,1,`m-1`],[1,`text-body-secondary`,`small`],[`href`,`components/button-group#nesting`],[`aria-label`,`Button group with nested dropdown`,`role`,`group`],[`variant`,`btn-group`],[`cButton`,``,`cDropdownToggle`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`cDropdownDivider`,``],[`href`,`components/button-group/#vertical-variation`],[`aria-label`,`Vertical button group`,`role`,`group`,3,`vertical`],[`cButton`,``,`color`,`dark`],[`placement`,`right-start`,`variant`,`btn-group`],[`cDropdownMenu`,``,`dark`,``],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`variant`,`outline`,3,`click`]],template:function(s,a){s&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Button Group`),B(),Ce(12,` `),P(13,`span`),Ce(14,`Basic example`),B(),Ce(15,`
      `),B(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`),Ce(20,`
          Wrap a series of `),P(21,`code`),Ce(22,`<CButton>`),B(),Ce(23,` components in
          `),P(24,`code`),Ce(25,`<c-button-group>`),B(),Ce(26,`.
        `),B(),Ce(27,`
        `),P(28,`app-docs-example`,3),Ce(29,`
          `),P(30,`c-button-group`,4),Ce(31,`
            `),P(32,`button`,5),Ce(33,`Left`),B(),Ce(34,`
            `),P(35,`button`,5),Ce(36,`Middle`),B(),Ce(37,`
            `),P(38,`button`,5),Ce(39,`Right`),B(),Ce(40,`
          `),B(),Ce(41,`
        `),B(),Ce(42,`
        `),P(43,`p`),Ce(44,`
          These classes can also be added to groups of links, as an alternative to the
          `),P(45,`code`),Ce(46,`<CNav>`),B(),Ce(47,` components.
        `),B(),Ce(48,`
        `),P(49,`app-docs-example`,3),Ce(50,`
          `),P(51,`c-button-group`),Ce(52,`
            `),P(53,`a`,6),Ce(54,`
              Active link
            `),B(),Ce(55,`
            `),P(56,`a`,7),Ce(57,`
              Link
            `),B(),Ce(58,`
            `),P(59,`a`,7),Ce(60,`
              Link
            `),B(),Ce(61,`
          `),B(),Ce(62,`
        `),B(),Ce(63,`
      `),B(),Ce(64,`
    `),B(),Ce(65,`
  `),B(),Ce(66,`
  `),P(67,`c-col`,0),Ce(68,`
    `),P(69,`c-card`,2),Ce(70,`
      `),P(71,`c-card-header`),Ce(72,`
        `),P(73,`strong`),Ce(74,`Angular Button Group`),B(),Ce(75,` `),P(76,`span`),Ce(77,`Mixed styles`),B(),Ce(78,`
      `),B(),Ce(79,`
      `),P(80,`c-card-body`),Ce(81,`
        `),P(82,`app-docs-example`,8),Ce(83,`
          `),P(84,`c-button-group`,9),Ce(85,`
            `),P(86,`button`,10),Ce(87,`Left`),B(),Ce(88,`
            `),P(89,`button`,11),Ce(90,`Middle`),B(),Ce(91,`
            `),P(92,`button`,12),Ce(93,`Right`),B(),Ce(94,`
          `),B(),Ce(95,`
        `),B(),Ce(96,`
      `),B(),Ce(97,`
    `),B(),Ce(98,`
  `),B(),Ce(99,`
  `),P(100,`c-col`,0),Ce(101,`
    `),P(102,`c-card`,2),Ce(103,`
      `),P(104,`c-card-header`),Ce(105,`
        `),P(106,`strong`),Ce(107,`Angular Button Group`),B(),Ce(108,` `),P(109,`span`),Ce(110,`Outlined styles`),B(),Ce(111,`
      `),B(),Ce(112,`
      `),P(113,`c-card-body`),Ce(114,`
        `),P(115,`app-docs-example`,13),Ce(116,`
          `),P(117,`c-button-group`,14),Ce(118,`
            `),P(119,`button`,15),Ce(120,`
              Left
            `),B(),Ce(121,`
            `),P(122,`button`,15),Ce(123,`
              Middle
            `),B(),Ce(124,`
            `),P(125,`button`,15),Ce(126,`
              Right
            `),B(),Ce(127,`
          `),B(),Ce(128,`
        `),B(),Ce(129,`
      `),B(),Ce(130,`
    `),B(),Ce(131,`
  `),B(),Ce(132,`
  `),P(133,`c-col`,0),Ce(134,`
    `),P(135,`c-card`,2),Ce(136,`
      `),P(137,`c-card-header`),Ce(138,`
        `),P(139,`strong`),Ce(140,`Angular Button Group`),B(),Ce(141,` `),P(142,`span`),Ce(143,`Checkbox and radio button groups`),B(),Ce(144,`
      `),B(),Ce(145,`
      `),P(146,`c-card-body`),Ce(147,`
        `),P(148,`p`),Ce(149,`
          Combine button-like checkbox and radio toggle buttons into a seamless looking button
          group.
        `),B(),Ce(150,`
        `),P(151,`app-docs-example`,16),Ce(152,`
          `),P(153,`form`,17),Ce(154,`
            `),P(155,`c-button-group`,18),Ce(156,`
              `),P(157,`input`,19),X1(),B(),Ce(158,`
              `),P(159,`label`,20),ce(`click`,function(){return a.setCheckBoxValue(`checkbox1`)}),Ce(160,`Checkbox 1`),B(),Ce(161,`

              `),P(162,`input`,21),X1(),B(),Ce(163,`
              `),P(164,`label`,20),ce(`click`,function(){return a.setCheckBoxValue(`checkbox2`)}),Ce(165,`Checkbox 2`),B(),Ce(166,`

              `),P(167,`input`,22),X1(),B(),Ce(168,`
              `),P(169,`label`,20),ce(`click`,function(){return a.setCheckBoxValue(`checkbox3`)}),Ce(170,`Checkbox
                3`),B(),Ce(171,`
            `),B(),Ce(172,`
          `),B(),Ce(173,`
          `),Re(174,`br`,23),Ce(175,`
        `),B(),Ce(176,`
        `),P(177,`app-docs-example`,16),Ce(178,`
          `),P(179,`form`,17),Ce(180,`
            `),P(181,`c-button-group`,24),Ce(182,`
              `),P(183,`input`,25),X1(),B(),Ce(184,`
              `),P(185,`label`,20),ce(`click`,function(){return a.setRadioValue(`Radio1`)}),Ce(186,`Radio 1`),B(),Ce(187,`

              `),P(188,`input`,26),X1(),B(),Ce(189,`
              `),P(190,`label`,20),ce(`click`,function(){return a.setRadioValue(`Radio2`)}),Ce(191,`Radio 2`),B(),Ce(192,`

              `),P(193,`input`,27),X1(),B(),Ce(194,`
              `),P(195,`label`,20),ce(`click`,function(){return a.setRadioValue(`Radio3`)}),Ce(196,`Radio 3`),B(),Ce(197,`
            `),B(),Ce(198,`
          `),B(),Ce(199,`
        `),B(),Ce(200,`
      `),B(),Ce(201,`
    `),B(),Ce(202,`
  `),B(),Ce(203,`
  `),P(204,`c-col`,0),Ce(205,`
    `),P(206,`c-card`,2),Ce(207,`
      `),P(208,`c-card-header`),Ce(209,`
        `),P(210,`strong`),Ce(211,`Angular Button Group`),B(),Ce(212,` `),P(213,`span`),Ce(214,`Button toolbar`),B(),Ce(215,`
      `),B(),Ce(216,`
      `),P(217,`c-card-body`),Ce(218,`
        `),P(219,`p`),Ce(220,`
          Join sets of button groups into button toolbars for more complicated components. Use
          utility classes as needed to space out groups, buttons, and more.
        `),B(),Ce(221,`
        `),P(222,`app-docs-example`,28),Ce(223,`
          `),P(224,`c-button-toolbar`,29),Ce(225,`
            `),P(226,`c-button-group`,30),Ce(227,`
              `),P(228,`button`,5),Ce(229,`1`),B(),Ce(230,`
              `),P(231,`button`,5),Ce(232,`2`),B(),Ce(233,`
              `),P(234,`button`,5),Ce(235,`3`),B(),Ce(236,`
              `),P(237,`button`,5),Ce(238,`4`),B(),Ce(239,`
            `),B(),Ce(240,`
            `),P(241,`c-button-group`,31),Ce(242,`
              `),P(243,`button`,32),Ce(244,`5`),B(),Ce(245,`
              `),P(246,`button`,32),Ce(247,`6`),B(),Ce(248,`
              `),P(249,`button`,32),Ce(250,`7`),B(),Ce(251,`
            `),B(),Ce(252,`
            `),P(253,`c-button-group`,33),Ce(254,`
              `),P(255,`button`,34),Ce(256,`8`),B(),Ce(257,`
            `),B(),Ce(258,`
          `),B(),Ce(259,`
        `),B(),Ce(260,`
        `),P(261,`p`),Ce(262,`
          Feel free to combine input groups with button groups in your toolbars. Similar to the
          example above, you\u2019ll likely need some utilities through to space items correctly.
        `),B(),Ce(263,`
        `),P(264,`app-docs-example`,28),Ce(265,`
          `),P(266,`c-button-toolbar`,35),Ce(267,`
            `),P(268,`c-button-group`,30),Ce(269,`
              `),P(270,`button`,36),Ce(271,`
                1
              `),B(),Ce(272,`
              `),P(273,`button`,36),Ce(274,`
                2
              `),B(),Ce(275,`
              `),P(276,`button`,36),Ce(277,`
                3
              `),B(),Ce(278,`
              `),P(279,`button`,36),Ce(280,`
                4
              `),B(),Ce(281,`
            `),B(),Ce(282,`
            `),P(283,`c-input-group`),Ce(284,`
              `),P(285,`span`,37),Ce(286,`@`),B(),Ce(287,`
              `),Re(288,`input`,38),Ce(289,`
            `),B(),Ce(290,`
          `),B(),Ce(291,`
          `),P(292,`c-button-toolbar`,39),Ce(293,`
            `),P(294,`c-button-group`,30),Ce(295,`
              `),P(296,`button`,36),Ce(297,`
                1
              `),B(),Ce(298,`
              `),P(299,`button`,36),Ce(300,`
                2
              `),B(),Ce(301,`
              `),P(302,`button`,36),Ce(303,`
                3
              `),B(),Ce(304,`
              `),P(305,`button`,36),Ce(306,`
                4
              `),B(),Ce(307,`
            `),B(),Ce(308,`
            `),P(309,`c-input-group`),Ce(310,`
              `),P(311,`span`,37),Ce(312,`@`),B(),Ce(313,`
              `),Re(314,`input`,38),Ce(315,`
            `),B(),Ce(316,`
          `),B(),Ce(317,`
        `),B(),Ce(318,`
      `),B(),Ce(319,`
    `),B(),Ce(320,`
  `),B(),Ce(321,`
  `),P(322,`c-col`,0),Ce(323,`
    `),P(324,`c-card`,2),Ce(325,`
      `),P(326,`c-card-header`),Ce(327,`
        `),P(328,`strong`),Ce(329,`Angular Button Group`),B(),Ce(330,` `),P(331,`span`),Ce(332,`Sizing`),B(),Ce(333,`
      `),B(),Ce(334,`
      `),P(335,`c-card-body`),Ce(336,`
        `),P(337,`p`),Ce(338,`
          Alternatively, of implementing button sizing classes to each button in a group, set
          `),P(339,`code`),Ce(340,`size`),B(),Ce(341,` property to all `),P(342,`code`),Ce(343,`<c-button-group>`),B(),Ce(344,`'s, including
          each one when nesting multiple groups.
        `),B(),Ce(345,`
        `),P(346,`app-docs-example`,40),Ce(347,`
          `),P(348,`c-button-group`,41),Ce(349,`
            `),P(350,`button`,42),Ce(351,`
              Left
            `),B(),Ce(352,`
            `),P(353,`button`,42),Ce(354,`
              Middle
            `),B(),Ce(355,`
            `),P(356,`button`,42),Ce(357,`
              Right
            `),B(),Ce(358,`
          `),B(),Ce(359,`
          `),Re(360,`br`),Ce(361,`
          `),P(362,`c-button-group`,43),Ce(363,`
            `),P(364,`button`,42),Ce(365,`
              Left
            `),B(),Ce(366,`
            `),P(367,`button`,42),Ce(368,`
              Middle
            `),B(),Ce(369,`
            `),P(370,`button`,42),Ce(371,`
              Right
            `),B(),Ce(372,`
          `),B(),Ce(373,`
          `),Re(374,`br`),Ce(375,`
          `),P(376,`c-button-group`,44),Ce(377,`
            `),P(378,`button`,42),Ce(379,`
              Left
            `),B(),Ce(380,`
            `),P(381,`button`,42),Ce(382,`
              Middle
            `),B(),Ce(383,`
            `),P(384,`button`,42),Ce(385,`
              Right
            `),B(),Ce(386,`
          `),B(),Ce(387,`
        `),B(),Ce(388,`
      `),B(),Ce(389,`
    `),B(),Ce(390,`
  `),B(),Ce(391,`
  `),P(392,`c-col`,0),Ce(393,`
    `),P(394,`c-card`,2),Ce(395,`
      `),P(396,`c-card-header`),Ce(397,`
        `),P(398,`strong`),Ce(399,`Angular Button Group`),B(),Ce(400,` `),P(401,`span`),Ce(402,`Nesting`),B(),Ce(403,`
      `),B(),Ce(404,`
      `),P(405,`c-card-body`),Ce(406,`
        `),P(407,`p`,45),Ce(408,`
          Put a `),P(409,`code`),Ce(410,`<c-button-group>`),B(),Ce(411,` inside another
          `),P(412,`code`),Ce(413,`<c-button-group>`),B(),Ce(414,` when you need dropdown menus combined with a series
          of buttons.
        `),B(),Ce(415,`
        `),P(416,`app-docs-example`,46),Ce(417,`
          `),P(418,`c-button-group`,47),Ce(419,`
            `),P(420,`button`,5),Ce(421,`1`),B(),Ce(422,`
            `),P(423,`button`,5),Ce(424,`2`),B(),Ce(425,`
            `),P(426,`c-dropdown`,48),Ce(427,`
              `),P(428,`button`,49),Ce(429,`
                Dropdown
              `),B(),Ce(430,`
              `),P(431,`ul`,50),Ce(432,`
                `),P(433,`li`)(434,`a`,51),Ce(435,`Action`),B()(),Ce(436,`
                `),P(437,`li`)(438,`a`,51),Ce(439,`Another action`),B()(),Ce(440,`
                `),P(441,`li`)(442,`a`,51),Ce(443,`Something else here`),B()(),Ce(444,`
                `),Re(445,`li`,52),Ce(446,`
                `),P(447,`li`)(448,`a`,51),Ce(449,`Separated link`),B()(),Ce(450,`
              `),B(),Ce(451,`
            `),B(),Ce(452,`
          `),B(),Ce(453,`
        `),B(),Ce(454,`
      `),B(),Ce(455,`
    `),B(),Ce(456,`
  `),B(),Ce(457,`
  `),P(458,`c-col`,0),Ce(459,`
    `),P(460,`c-card`,2),Ce(461,`
      `),P(462,`c-card-header`),Ce(463,`
        `),P(464,`strong`),Ce(465,`Angular Button Group`),B(),Ce(466,` `),P(467,`span`),Ce(468,`Vertical variation`),B(),Ce(469,`
      `),B(),Ce(470,`
      `),P(471,`c-card-body`),Ce(472,`
        `),P(473,`p`,45),Ce(474,`
          Create a set of buttons that appear vertically stacked rather than horizontally.
          `),P(475,`strong`),Ce(476,`Split button dropdowns are not supported here.`),B(),Ce(477,`
        `),B(),Ce(478,`
        `),P(479,`app-docs-example`,53),Ce(480,`
          `),P(481,`c-button-group`,54),Ce(482,`
            `),P(483,`button`,55),Ce(484,`Button`),B(),Ce(485,`
            `),P(486,`button`,55),Ce(487,`Button`),B(),Ce(488,`
            `),P(489,`button`,55),Ce(490,`Button`),B(),Ce(491,`
            `),P(492,`button`,55),Ce(493,`Button`),B(),Ce(494,`
            `),P(495,`button`,55),Ce(496,`Button`),B(),Ce(497,`
            `),P(498,`button`,55),Ce(499,`Button`),B(),Ce(500,`
            `),P(501,`button`,55),Ce(502,`Button`),B(),Ce(503,`
          `),B(),Ce(504,`
          `),Re(505,`br`),Ce(506,`
        `),B(),Ce(507,`
        `),P(508,`app-docs-example`,53),Ce(509,`
          `),P(510,`c-button-group`,54),Ce(511,`
            `),P(512,`button`,5),Ce(513,`Button`),B(),Ce(514,`
            `),P(515,`button`,5),Ce(516,`Button`),B(),Ce(517,`
            `),P(518,`c-dropdown`,48),Ce(519,`
              `),P(520,`button`,49),Ce(521,`
                Dropdown
              `),B(),Ce(522,`
              `),P(523,`ul`,50),Ce(524,`
                `),P(525,`li`)(526,`a`,51),Ce(527,`Action`),B()(),Ce(528,`
                `),P(529,`li`)(530,`a`,51),Ce(531,`Another action`),B()(),Ce(532,`
                `),P(533,`li`)(534,`a`,51),Ce(535,`Something else here`),B()(),Ce(536,`
                `),Re(537,`li`,52),Ce(538,`
                `),P(539,`li`)(540,`a`,51),Ce(541,`Separated link`),B()(),Ce(542,`
              `),B(),Ce(543,`
            `),B(),Ce(544,`
            `),P(545,`button`,5),Ce(546,`Button`),B(),Ce(547,`
            `),P(548,`button`,5),Ce(549,`Button`),B(),Ce(550,`
            `),P(551,`c-dropdown`,48),Ce(552,`
              `),P(553,`button`,49),Ce(554,`
                Dropdown
              `),B(),Ce(555,`
              `),P(556,`ul`,50),Ce(557,`
                `),P(558,`li`)(559,`a`,51),Ce(560,`Action`),B()(),Ce(561,`
                `),P(562,`li`)(563,`a`,51),Ce(564,`Another action`),B()(),Ce(565,`
                `),P(566,`li`)(567,`a`,51),Ce(568,`Something else here`),B()(),Ce(569,`
                `),Re(570,`li`,52),Ce(571,`
                `),P(572,`li`)(573,`a`,51),Ce(574,`Separated link`),B()(),Ce(575,`
              `),B(),Ce(576,`
            `),B(),Ce(577,`
            `),P(578,`c-dropdown`,56),Ce(579,`
              `),P(580,`button`,49),Ce(581,`
                Dropdown
              `),B(),Ce(582,`
              `),P(583,`ul`,57),Ce(584,`
                `),P(585,`li`)(586,`a`,51),Ce(587,`Action`),B()(),Ce(588,`
                `),P(589,`li`)(590,`a`,51),Ce(591,`Another action`),B()(),Ce(592,`
                `),P(593,`li`)(594,`a`,51),Ce(595,`Something else here`),B()(),Ce(596,`
                `),Re(597,`li`,52),Ce(598,`
                `),P(599,`li`)(600,`a`,51),Ce(601,`Separated link`),B()(),Ce(602,`
              `),B(),Ce(603,`
            `),B(),Ce(604,`
            `),P(605,`c-dropdown`,48),Ce(606,`
              `),P(607,`button`,49),Ce(608,`
                Dropdown
              `),B(),Ce(609,`
              `),P(610,`ul`,50),Ce(611,`
                `),P(612,`li`)(613,`a`,51),Ce(614,`Action`),B()(),Ce(615,`
                `),P(616,`li`)(617,`a`,51),Ce(618,`Another action`),B()(),Ce(619,`
                `),P(620,`li`)(621,`a`,51),Ce(622,`Something else here`),B()(),Ce(623,`
                `),Re(624,`li`,52),Ce(625,`
                `),P(626,`li`)(627,`a`,51),Ce(628,`Separated link`),B()(),Ce(629,`
              `),B(),Ce(630,`
            `),B(),Ce(631,`
          `),B(),Ce(632,`
        `),B(),Ce(633,`
        `),P(634,`app-docs-example`,53),Ce(635,`
          `),P(636,`form`,17),Ce(637,`
            `),P(638,`c-button-group`,54),Ce(639,`
              `),P(640,`input`,25),X1(),B(),Ce(641,`
              `),P(642,`label`,58),ce(`click`,function(){return a.setRadioValue(`Radio1`)}),Ce(643,`Radio 1`),B(),Ce(644,`

              `),P(645,`input`,26),X1(),B(),Ce(646,`
              `),P(647,`label`,58),ce(`click`,function(){return a.setRadioValue(`Radio2`)}),Ce(648,`Radio 2`),B(),Ce(649,`

              `),P(650,`input`,27),X1(),B(),Ce(651,`
              `),P(652,`label`,58),ce(`click`,function(){return a.setRadioValue(`Radio3`)}),Ce(653,`Radio
                3`),B(),Ce(654,`
            `),B(),Ce(655,`
          `),B(),Ce(656,`
        `),B(),Ce(657,`
      `),B(),Ce(658,`
    `),B(),Ce(659,`
  `),B(),Ce(660,`
`),B()),s&2&&(w(53),$(`active`,!0)(`routerLink`,vn(30,l)),w(3),$(`routerLink`,vn(31,l)),w(3),$(`routerLink`,vn(32,l)),w(94),$(`formGroup`,a.formCheck1),w(4),eF(),w(5),eF(),w(5),eF(),w(12),$(`formGroup`,a.formRadio1),w(4),eF(),w(5),eF(),w(5),eF(),w(241),$(`routerLink`,vn(33,l)),w(4),$(`routerLink`,vn(34,l)),w(4),$(`routerLink`,vn(35,l)),w(6),$(`routerLink`,vn(36,l)),w(33),$(`vertical`,!0),w(29),$(`vertical`,!0),w(16),$(`routerLink`,vn(37,l)),w(4),$(`routerLink`,vn(38,l)),w(4),$(`routerLink`,vn(39,l)),w(6),$(`routerLink`,vn(40,l)),w(19),$(`routerLink`,vn(41,l)),w(4),$(`routerLink`,vn(42,l)),w(4),$(`routerLink`,vn(43,l)),w(6),$(`routerLink`,vn(44,l)),w(13),$(`routerLink`,vn(45,l)),w(4),$(`routerLink`,vn(46,l)),w(4),$(`routerLink`,vn(47,l)),w(6),$(`routerLink`,vn(48,l)),w(13),$(`routerLink`,vn(49,l)),w(4),$(`routerLink`,vn(50,l)),w(4),$(`routerLink`,vn(51,l)),w(6),$(`routerLink`,vn(52,l)),w(9),$(`formGroup`,a.formRadio1),w(2),$(`vertical`,!0),w(2),eF(),w(5),eF(),w(5),eF())},dependencies:[Ele,kU,Za,pU,Xa,E,Yae,lU,ui,Mte,yte,AN,oH,$H,pte,hte,jH,WH,dx,Qae,_le,wle,vle,Mx,cx,Op,ux,fle,c],encapsulation:2})}};export{X as ButtonGroupsComponent};