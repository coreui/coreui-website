import"./chunk-CAlHJ2oU.js";import"./chunk-BSxACh6i.js";import{t as $}from"./chunk-BghebSDh.js";import{t as c}from"./chunk-ClhkI8Wu.js";import{$t as bl,C as F2,Co as xC,Di as Mm,Dt as V0,Et as UE,Fi as Pb,Ht as Yn,Ii as Pm,Ka as lw,Ki as UC,L as Io,Mt as WS,N as H2,Na as hu,Nt as Wu,On as jE,Sr as zu,T as Fr,V as Jc,Wa as ls,Wt as ZL,Y as M1,bn as gi,fn as eo,gr as xo,h as Ci,ha as b,j as GC,jn as kM,k as G0,ki as Nm,kn as ju,mt as R2,nn as cn,ra as Ww,s as $E,uo as qw,vn as g2,xr as zE,z as JI,zn as m2}from"./main-CY75QKRB.js";var l=()=>[];var X=class S{constructor(){this.formBuilder=b(zE);this.formCheck1=this.formBuilder.group({checkbox1:!1,checkbox2:!1,checkbox3:!1});this.formRadio1=new jE({radio1:new $E(`Radio1`)})}setCheckBoxValue(p){let s=this.formCheck1.get(p)?.value,a=this.formCheck1.value;a[p]=!s,this.formCheck1.setValue(a)}setRadioValue(p){this.formRadio1.setValue({radio1:p})}static{this.ɵfac=function(s){return new(s||S)}}static{this.ɵcmp=Pb({type:S,selectors:[[`app-button-groups`]],decls:661,vars:53,consts:[[`xs`,`12`],[`href`,`components/button-group`,`title`,`Button Group`],[1,`mb-4`],[`href`,`components/button-group`],[`aria-label`,`Basic example`,`role`,`group`],[`cButton`,``,`color`,`primary`],[`cButton`,``,`color`,`primary`,3,`active`,`routerLink`],[`cButton`,``,`color`,`primary`,3,`routerLink`],[`href`,`components/button-group#mixed-styles`],[`aria-label`,`Basic mixed styles example`,`role`,`group`],[`cButton`,``,`color`,`danger`],[`cButton`,``,`color`,`warning`],[`cButton`,``,`color`,`success`],[`href`,`components/button-group#outlined-styles`],[`aria-label`,`Basic outlined example`,`role`,`group`],[`cButton`,``,`color`,`primary`,`variant`,`outline`],[`href`,`components/button-group#checkbox-and-radio-button-groups`],[3,`formGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[1,`mb-3`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`href`,`components/button-group#button-toolbar`],[`aria-label`,`Toolbar with button groups`,`role`,`group`],[`aria-label`,`First group`,`role`,`group`,1,`me-2`],[`aria-label`,`Second group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`secondary`],[`aria-label`,`Third group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`info`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`mb-3`],[`cButton`,``,`color`,`secondary`,`variant`,`outline`],[`cInputGroupText`,``],[`aria-describedby`,`btnGroupAddon`,`aria-label`,`Input group example`,`cFormControl`,``,`placeholder`,`Input group example`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`justify-content-between`],[`href`,`components/button-group#sizing`],[`aria-label`,`Large button group`,`role`,`group`,`size`,`lg`,1,`m-1`],[`cButton`,``,`color`,`dark`,`variant`,`outline`],[`aria-label`,`Default button group`,`role`,`group`,1,`m-1`],[`aria-label`,`Small button group`,`role`,`group`,`size`,`sm`,1,`m-1`],[1,`text-body-secondary`,`small`],[`href`,`components/button-group#nesting`],[`aria-label`,`Button group with nested dropdown`,`role`,`group`],[`variant`,`btn-group`],[`cButton`,``,`cDropdownToggle`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`cDropdownDivider`,``],[`href`,`components/button-group/#vertical-variation`],[`aria-label`,`Vertical button group`,`role`,`group`,3,`vertical`],[`cButton`,``,`color`,`dark`],[`placement`,`right-start`,`variant`,`btn-group`],[`cDropdownMenu`,``,`dark`,``],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`variant`,`outline`,3,`click`]],template:function(s,a){s&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Button Group`),hu(),xC(12,` `),ls(13,`span`),xC(14,`Basic example`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`),xC(20,`
          Wrap a series of `),ls(21,`code`),xC(22,`<CButton>`),hu(),xC(23,` components in
          `),ls(24,`code`),xC(25,`<c-button-group>`),hu(),xC(26,`.
        `),hu(),xC(27,`
        `),ls(28,`app-docs-example`,3),xC(29,`
          `),ls(30,`c-button-group`,4),xC(31,`
            `),ls(32,`button`,5),xC(33,`Left`),hu(),xC(34,`
            `),ls(35,`button`,5),xC(36,`Middle`),hu(),xC(37,`
            `),ls(38,`button`,5),xC(39,`Right`),hu(),xC(40,`
          `),hu(),xC(41,`
        `),hu(),xC(42,`
        `),ls(43,`p`),xC(44,`
          These classes can also be added to groups of links, as an alternative to the
          `),ls(45,`code`),xC(46,`<CNav>`),hu(),xC(47,` components.
        `),hu(),xC(48,`
        `),ls(49,`app-docs-example`,3),xC(50,`
          `),ls(51,`c-button-group`),xC(52,`
            `),ls(53,`a`,6),xC(54,`
              Active link
            `),hu(),xC(55,`
            `),ls(56,`a`,7),xC(57,`
              Link
            `),hu(),xC(58,`
            `),ls(59,`a`,7),xC(60,`
              Link
            `),hu(),xC(61,`
          `),hu(),xC(62,`
        `),hu(),xC(63,`
      `),hu(),xC(64,`
    `),hu(),xC(65,`
  `),hu(),xC(66,`
  `),ls(67,`c-col`,0),xC(68,`
    `),ls(69,`c-card`,2),xC(70,`
      `),ls(71,`c-card-header`),xC(72,`
        `),ls(73,`strong`),xC(74,`Angular Button Group`),hu(),xC(75,` `),ls(76,`span`),xC(77,`Mixed styles`),hu(),xC(78,`
      `),hu(),xC(79,`
      `),ls(80,`c-card-body`),xC(81,`
        `),ls(82,`app-docs-example`,8),xC(83,`
          `),ls(84,`c-button-group`,9),xC(85,`
            `),ls(86,`button`,10),xC(87,`Left`),hu(),xC(88,`
            `),ls(89,`button`,11),xC(90,`Middle`),hu(),xC(91,`
            `),ls(92,`button`,12),xC(93,`Right`),hu(),xC(94,`
          `),hu(),xC(95,`
        `),hu(),xC(96,`
      `),hu(),xC(97,`
    `),hu(),xC(98,`
  `),hu(),xC(99,`
  `),ls(100,`c-col`,0),xC(101,`
    `),ls(102,`c-card`,2),xC(103,`
      `),ls(104,`c-card-header`),xC(105,`
        `),ls(106,`strong`),xC(107,`Angular Button Group`),hu(),xC(108,` `),ls(109,`span`),xC(110,`Outlined styles`),hu(),xC(111,`
      `),hu(),xC(112,`
      `),ls(113,`c-card-body`),xC(114,`
        `),ls(115,`app-docs-example`,13),xC(116,`
          `),ls(117,`c-button-group`,14),xC(118,`
            `),ls(119,`button`,15),xC(120,`
              Left
            `),hu(),xC(121,`
            `),ls(122,`button`,15),xC(123,`
              Middle
            `),hu(),xC(124,`
            `),ls(125,`button`,15),xC(126,`
              Right
            `),hu(),xC(127,`
          `),hu(),xC(128,`
        `),hu(),xC(129,`
      `),hu(),xC(130,`
    `),hu(),xC(131,`
  `),hu(),xC(132,`
  `),ls(133,`c-col`,0),xC(134,`
    `),ls(135,`c-card`,2),xC(136,`
      `),ls(137,`c-card-header`),xC(138,`
        `),ls(139,`strong`),xC(140,`Angular Button Group`),hu(),xC(141,` `),ls(142,`span`),xC(143,`Checkbox and radio button groups`),hu(),xC(144,`
      `),hu(),xC(145,`
      `),ls(146,`c-card-body`),xC(147,`
        `),ls(148,`p`),xC(149,`
          Combine button-like checkbox and radio toggle buttons into a seamless looking button
          group.
        `),hu(),xC(150,`
        `),ls(151,`app-docs-example`,16),xC(152,`
          `),ls(153,`form`,17),xC(154,`
            `),ls(155,`c-button-group`,18),xC(156,`
              `),ls(157,`input`,19),Ww(),hu(),xC(158,`
              `),ls(159,`label`,20),Pm(`click`,function(){return a.setCheckBoxValue(`checkbox1`)}),xC(160,`Checkbox 1`),hu(),xC(161,`

              `),ls(162,`input`,21),Ww(),hu(),xC(163,`
              `),ls(164,`label`,20),Pm(`click`,function(){return a.setCheckBoxValue(`checkbox2`)}),xC(165,`Checkbox 2`),hu(),xC(166,`

              `),ls(167,`input`,22),Ww(),hu(),xC(168,`
              `),ls(169,`label`,20),Pm(`click`,function(){return a.setCheckBoxValue(`checkbox3`)}),xC(170,`Checkbox
                3`),hu(),xC(171,`
            `),hu(),xC(172,`
          `),hu(),xC(173,`
          `),Nm(174,`br`,23),xC(175,`
        `),hu(),xC(176,`
        `),ls(177,`app-docs-example`,16),xC(178,`
          `),ls(179,`form`,17),xC(180,`
            `),ls(181,`c-button-group`,24),xC(182,`
              `),ls(183,`input`,25),Ww(),hu(),xC(184,`
              `),ls(185,`label`,20),Pm(`click`,function(){return a.setRadioValue(`Radio1`)}),xC(186,`Radio 1`),hu(),xC(187,`

              `),ls(188,`input`,26),Ww(),hu(),xC(189,`
              `),ls(190,`label`,20),Pm(`click`,function(){return a.setRadioValue(`Radio2`)}),xC(191,`Radio 2`),hu(),xC(192,`

              `),ls(193,`input`,27),Ww(),hu(),xC(194,`
              `),ls(195,`label`,20),Pm(`click`,function(){return a.setRadioValue(`Radio3`)}),xC(196,`Radio 3`),hu(),xC(197,`
            `),hu(),xC(198,`
          `),hu(),xC(199,`
        `),hu(),xC(200,`
      `),hu(),xC(201,`
    `),hu(),xC(202,`
  `),hu(),xC(203,`
  `),ls(204,`c-col`,0),xC(205,`
    `),ls(206,`c-card`,2),xC(207,`
      `),ls(208,`c-card-header`),xC(209,`
        `),ls(210,`strong`),xC(211,`Angular Button Group`),hu(),xC(212,` `),ls(213,`span`),xC(214,`Button toolbar`),hu(),xC(215,`
      `),hu(),xC(216,`
      `),ls(217,`c-card-body`),xC(218,`
        `),ls(219,`p`),xC(220,`
          Join sets of button groups into button toolbars for more complicated components. Use
          utility classes as needed to space out groups, buttons, and more.
        `),hu(),xC(221,`
        `),ls(222,`app-docs-example`,28),xC(223,`
          `),ls(224,`c-button-toolbar`,29),xC(225,`
            `),ls(226,`c-button-group`,30),xC(227,`
              `),ls(228,`button`,5),xC(229,`1`),hu(),xC(230,`
              `),ls(231,`button`,5),xC(232,`2`),hu(),xC(233,`
              `),ls(234,`button`,5),xC(235,`3`),hu(),xC(236,`
              `),ls(237,`button`,5),xC(238,`4`),hu(),xC(239,`
            `),hu(),xC(240,`
            `),ls(241,`c-button-group`,31),xC(242,`
              `),ls(243,`button`,32),xC(244,`5`),hu(),xC(245,`
              `),ls(246,`button`,32),xC(247,`6`),hu(),xC(248,`
              `),ls(249,`button`,32),xC(250,`7`),hu(),xC(251,`
            `),hu(),xC(252,`
            `),ls(253,`c-button-group`,33),xC(254,`
              `),ls(255,`button`,34),xC(256,`8`),hu(),xC(257,`
            `),hu(),xC(258,`
          `),hu(),xC(259,`
        `),hu(),xC(260,`
        `),ls(261,`p`),xC(262,`
          Feel free to combine input groups with button groups in your toolbars. Similar to the
          example above, you\u2019ll likely need some utilities through to space items correctly.
        `),hu(),xC(263,`
        `),ls(264,`app-docs-example`,28),xC(265,`
          `),ls(266,`c-button-toolbar`,35),xC(267,`
            `),ls(268,`c-button-group`,30),xC(269,`
              `),ls(270,`button`,36),xC(271,`
                1
              `),hu(),xC(272,`
              `),ls(273,`button`,36),xC(274,`
                2
              `),hu(),xC(275,`
              `),ls(276,`button`,36),xC(277,`
                3
              `),hu(),xC(278,`
              `),ls(279,`button`,36),xC(280,`
                4
              `),hu(),xC(281,`
            `),hu(),xC(282,`
            `),ls(283,`c-input-group`),xC(284,`
              `),ls(285,`span`,37),xC(286,`@`),hu(),xC(287,`
              `),Nm(288,`input`,38),xC(289,`
            `),hu(),xC(290,`
          `),hu(),xC(291,`
          `),ls(292,`c-button-toolbar`,39),xC(293,`
            `),ls(294,`c-button-group`,30),xC(295,`
              `),ls(296,`button`,36),xC(297,`
                1
              `),hu(),xC(298,`
              `),ls(299,`button`,36),xC(300,`
                2
              `),hu(),xC(301,`
              `),ls(302,`button`,36),xC(303,`
                3
              `),hu(),xC(304,`
              `),ls(305,`button`,36),xC(306,`
                4
              `),hu(),xC(307,`
            `),hu(),xC(308,`
            `),ls(309,`c-input-group`),xC(310,`
              `),ls(311,`span`,37),xC(312,`@`),hu(),xC(313,`
              `),Nm(314,`input`,38),xC(315,`
            `),hu(),xC(316,`
          `),hu(),xC(317,`
        `),hu(),xC(318,`
      `),hu(),xC(319,`
    `),hu(),xC(320,`
  `),hu(),xC(321,`
  `),ls(322,`c-col`,0),xC(323,`
    `),ls(324,`c-card`,2),xC(325,`
      `),ls(326,`c-card-header`),xC(327,`
        `),ls(328,`strong`),xC(329,`Angular Button Group`),hu(),xC(330,` `),ls(331,`span`),xC(332,`Sizing`),hu(),xC(333,`
      `),hu(),xC(334,`
      `),ls(335,`c-card-body`),xC(336,`
        `),ls(337,`p`),xC(338,`
          Alternatively, of implementing button sizing classes to each button in a group, set
          `),ls(339,`code`),xC(340,`size`),hu(),xC(341,` property to all `),ls(342,`code`),xC(343,`<c-button-group>`),hu(),xC(344,`'s, including
          each one when nesting multiple groups.
        `),hu(),xC(345,`
        `),ls(346,`app-docs-example`,40),xC(347,`
          `),ls(348,`c-button-group`,41),xC(349,`
            `),ls(350,`button`,42),xC(351,`
              Left
            `),hu(),xC(352,`
            `),ls(353,`button`,42),xC(354,`
              Middle
            `),hu(),xC(355,`
            `),ls(356,`button`,42),xC(357,`
              Right
            `),hu(),xC(358,`
          `),hu(),xC(359,`
          `),Nm(360,`br`),xC(361,`
          `),ls(362,`c-button-group`,43),xC(363,`
            `),ls(364,`button`,42),xC(365,`
              Left
            `),hu(),xC(366,`
            `),ls(367,`button`,42),xC(368,`
              Middle
            `),hu(),xC(369,`
            `),ls(370,`button`,42),xC(371,`
              Right
            `),hu(),xC(372,`
          `),hu(),xC(373,`
          `),Nm(374,`br`),xC(375,`
          `),ls(376,`c-button-group`,44),xC(377,`
            `),ls(378,`button`,42),xC(379,`
              Left
            `),hu(),xC(380,`
            `),ls(381,`button`,42),xC(382,`
              Middle
            `),hu(),xC(383,`
            `),ls(384,`button`,42),xC(385,`
              Right
            `),hu(),xC(386,`
          `),hu(),xC(387,`
        `),hu(),xC(388,`
      `),hu(),xC(389,`
    `),hu(),xC(390,`
  `),hu(),xC(391,`
  `),ls(392,`c-col`,0),xC(393,`
    `),ls(394,`c-card`,2),xC(395,`
      `),ls(396,`c-card-header`),xC(397,`
        `),ls(398,`strong`),xC(399,`Angular Button Group`),hu(),xC(400,` `),ls(401,`span`),xC(402,`Nesting`),hu(),xC(403,`
      `),hu(),xC(404,`
      `),ls(405,`c-card-body`),xC(406,`
        `),ls(407,`p`,45),xC(408,`
          Put a `),ls(409,`code`),xC(410,`<c-button-group>`),hu(),xC(411,` inside another
          `),ls(412,`code`),xC(413,`<c-button-group>`),hu(),xC(414,` when you need dropdown menus combined with a series
          of buttons.
        `),hu(),xC(415,`
        `),ls(416,`app-docs-example`,46),xC(417,`
          `),ls(418,`c-button-group`,47),xC(419,`
            `),ls(420,`button`,5),xC(421,`1`),hu(),xC(422,`
            `),ls(423,`button`,5),xC(424,`2`),hu(),xC(425,`
            `),ls(426,`c-dropdown`,48),xC(427,`
              `),ls(428,`button`,49),xC(429,`
                Dropdown
              `),hu(),xC(430,`
              `),ls(431,`ul`,50),xC(432,`
                `),ls(433,`li`)(434,`a`,51),xC(435,`Action`),hu()(),xC(436,`
                `),ls(437,`li`)(438,`a`,51),xC(439,`Another action`),hu()(),xC(440,`
                `),ls(441,`li`)(442,`a`,51),xC(443,`Something else here`),hu()(),xC(444,`
                `),Nm(445,`li`,52),xC(446,`
                `),ls(447,`li`)(448,`a`,51),xC(449,`Separated link`),hu()(),xC(450,`
              `),hu(),xC(451,`
            `),hu(),xC(452,`
          `),hu(),xC(453,`
        `),hu(),xC(454,`
      `),hu(),xC(455,`
    `),hu(),xC(456,`
  `),hu(),xC(457,`
  `),ls(458,`c-col`,0),xC(459,`
    `),ls(460,`c-card`,2),xC(461,`
      `),ls(462,`c-card-header`),xC(463,`
        `),ls(464,`strong`),xC(465,`Angular Button Group`),hu(),xC(466,` `),ls(467,`span`),xC(468,`Vertical variation`),hu(),xC(469,`
      `),hu(),xC(470,`
      `),ls(471,`c-card-body`),xC(472,`
        `),ls(473,`p`,45),xC(474,`
          Create a set of buttons that appear vertically stacked rather than horizontally.
          `),ls(475,`strong`),xC(476,`Split button dropdowns are not supported here.`),hu(),xC(477,`
        `),hu(),xC(478,`
        `),ls(479,`app-docs-example`,53),xC(480,`
          `),ls(481,`c-button-group`,54),xC(482,`
            `),ls(483,`button`,55),xC(484,`Button`),hu(),xC(485,`
            `),ls(486,`button`,55),xC(487,`Button`),hu(),xC(488,`
            `),ls(489,`button`,55),xC(490,`Button`),hu(),xC(491,`
            `),ls(492,`button`,55),xC(493,`Button`),hu(),xC(494,`
            `),ls(495,`button`,55),xC(496,`Button`),hu(),xC(497,`
            `),ls(498,`button`,55),xC(499,`Button`),hu(),xC(500,`
            `),ls(501,`button`,55),xC(502,`Button`),hu(),xC(503,`
          `),hu(),xC(504,`
          `),Nm(505,`br`),xC(506,`
        `),hu(),xC(507,`
        `),ls(508,`app-docs-example`,53),xC(509,`
          `),ls(510,`c-button-group`,54),xC(511,`
            `),ls(512,`button`,5),xC(513,`Button`),hu(),xC(514,`
            `),ls(515,`button`,5),xC(516,`Button`),hu(),xC(517,`
            `),ls(518,`c-dropdown`,48),xC(519,`
              `),ls(520,`button`,49),xC(521,`
                Dropdown
              `),hu(),xC(522,`
              `),ls(523,`ul`,50),xC(524,`
                `),ls(525,`li`)(526,`a`,51),xC(527,`Action`),hu()(),xC(528,`
                `),ls(529,`li`)(530,`a`,51),xC(531,`Another action`),hu()(),xC(532,`
                `),ls(533,`li`)(534,`a`,51),xC(535,`Something else here`),hu()(),xC(536,`
                `),Nm(537,`li`,52),xC(538,`
                `),ls(539,`li`)(540,`a`,51),xC(541,`Separated link`),hu()(),xC(542,`
              `),hu(),xC(543,`
            `),hu(),xC(544,`
            `),ls(545,`button`,5),xC(546,`Button`),hu(),xC(547,`
            `),ls(548,`button`,5),xC(549,`Button`),hu(),xC(550,`
            `),ls(551,`c-dropdown`,48),xC(552,`
              `),ls(553,`button`,49),xC(554,`
                Dropdown
              `),hu(),xC(555,`
              `),ls(556,`ul`,50),xC(557,`
                `),ls(558,`li`)(559,`a`,51),xC(560,`Action`),hu()(),xC(561,`
                `),ls(562,`li`)(563,`a`,51),xC(564,`Another action`),hu()(),xC(565,`
                `),ls(566,`li`)(567,`a`,51),xC(568,`Something else here`),hu()(),xC(569,`
                `),Nm(570,`li`,52),xC(571,`
                `),ls(572,`li`)(573,`a`,51),xC(574,`Separated link`),hu()(),xC(575,`
              `),hu(),xC(576,`
            `),hu(),xC(577,`
            `),ls(578,`c-dropdown`,56),xC(579,`
              `),ls(580,`button`,49),xC(581,`
                Dropdown
              `),hu(),xC(582,`
              `),ls(583,`ul`,57),xC(584,`
                `),ls(585,`li`)(586,`a`,51),xC(587,`Action`),hu()(),xC(588,`
                `),ls(589,`li`)(590,`a`,51),xC(591,`Another action`),hu()(),xC(592,`
                `),ls(593,`li`)(594,`a`,51),xC(595,`Something else here`),hu()(),xC(596,`
                `),Nm(597,`li`,52),xC(598,`
                `),ls(599,`li`)(600,`a`,51),xC(601,`Separated link`),hu()(),xC(602,`
              `),hu(),xC(603,`
            `),hu(),xC(604,`
            `),ls(605,`c-dropdown`,48),xC(606,`
              `),ls(607,`button`,49),xC(608,`
                Dropdown
              `),hu(),xC(609,`
              `),ls(610,`ul`,50),xC(611,`
                `),ls(612,`li`)(613,`a`,51),xC(614,`Action`),hu()(),xC(615,`
                `),ls(616,`li`)(617,`a`,51),xC(618,`Another action`),hu()(),xC(619,`
                `),ls(620,`li`)(621,`a`,51),xC(622,`Something else here`),hu()(),xC(623,`
                `),Nm(624,`li`,52),xC(625,`
                `),ls(626,`li`)(627,`a`,51),xC(628,`Separated link`),hu()(),xC(629,`
              `),hu(),xC(630,`
            `),hu(),xC(631,`
          `),hu(),xC(632,`
        `),hu(),xC(633,`
        `),ls(634,`app-docs-example`,53),xC(635,`
          `),ls(636,`form`,17),xC(637,`
            `),ls(638,`c-button-group`,54),xC(639,`
              `),ls(640,`input`,25),Ww(),hu(),xC(641,`
              `),ls(642,`label`,58),Pm(`click`,function(){return a.setRadioValue(`Radio1`)}),xC(643,`Radio 1`),hu(),xC(644,`

              `),ls(645,`input`,26),Ww(),hu(),xC(646,`
              `),ls(647,`label`,58),Pm(`click`,function(){return a.setRadioValue(`Radio2`)}),xC(648,`Radio 2`),hu(),xC(649,`

              `),ls(650,`input`,27),Ww(),hu(),xC(651,`
              `),ls(652,`label`,58),Pm(`click`,function(){return a.setRadioValue(`Radio3`)}),xC(653,`Radio
                3`),hu(),xC(654,`
            `),hu(),xC(655,`
          `),hu(),xC(656,`
        `),hu(),xC(657,`
      `),hu(),xC(658,`
    `),hu(),xC(659,`
  `),hu(),xC(660,`
`),hu()),s&2&&(lw(53),Mm(`active`,!0)(`routerLink`,UC(30,l)),lw(3),Mm(`routerLink`,UC(31,l)),lw(3),Mm(`routerLink`,UC(32,l)),lw(94),Mm(`formGroup`,a.formCheck1),lw(4),qw(),lw(5),qw(),lw(5),qw(),lw(12),Mm(`formGroup`,a.formRadio1),lw(4),qw(),lw(5),qw(),lw(5),qw(),lw(241),Mm(`routerLink`,UC(33,l)),lw(4),Mm(`routerLink`,UC(34,l)),lw(4),Mm(`routerLink`,UC(35,l)),lw(6),Mm(`routerLink`,UC(36,l)),lw(33),Mm(`vertical`,!0),lw(29),Mm(`vertical`,!0),lw(16),Mm(`routerLink`,UC(37,l)),lw(4),Mm(`routerLink`,UC(38,l)),lw(4),Mm(`routerLink`,UC(39,l)),lw(6),Mm(`routerLink`,UC(40,l)),lw(19),Mm(`routerLink`,UC(41,l)),lw(4),Mm(`routerLink`,UC(42,l)),lw(4),Mm(`routerLink`,UC(43,l)),lw(6),Mm(`routerLink`,UC(44,l)),lw(13),Mm(`routerLink`,UC(45,l)),lw(4),Mm(`routerLink`,UC(46,l)),lw(4),Mm(`routerLink`,UC(47,l)),lw(6),Mm(`routerLink`,UC(48,l)),lw(13),Mm(`routerLink`,UC(49,l)),lw(4),Mm(`routerLink`,UC(50,l)),lw(4),Mm(`routerLink`,UC(51,l)),lw(6),Mm(`routerLink`,UC(52,l)),lw(9),Mm(`formGroup`,a.formRadio1),lw(2),Mm(`vertical`,!0),lw(2),qw(),lw(5),qw(),lw(5),qw())},dependencies:[H2,M1,Io,JI,xo,$,m2,Fr,gi,Wu,UE,eo,WS,kM,bl,GC,ju,zu,G0,g2,R2,F2,Jc,cn,Ci,Yn,V0,ZL,c],encapsulation:2})}};export{X as ButtonGroupsComponent};