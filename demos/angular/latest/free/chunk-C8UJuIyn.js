import{t as E}from"./chunk-CJ09X4a3.js";import{t as c}from"./chunk-B2ea2GnE.js";import{$n as cle,$r as mU,$t as S,A as F,Bn as aF,Dn as ZH,Er as h,Et as Nx,Fi as t2,Gr as kte,Hi as ue,Lt as PN,On as Za,Qi as vx,Tr as gx,Ui as ule,W as Hle,Wt as Pte,Xi as vn,Zt as Rp,_n as Xa,a as A,ai as mx,ct as L,f as Ble,gr as fi,ia as wte,jt as Oe,k as Ete,l as Ate,la as xle,ln as UU,ma as ye,na as wle,pn as WH,sn as Tte,t as $,ua as xte,ui as oF,v as DU,vi as pH,zr as jle}from"./main-TH7QW54T.js";var l=()=>[];var X=class S$1{constructor(){this.formBuilder=h(kte);this.formCheck1=this.formBuilder.group({checkbox1:!1,checkbox2:!1,checkbox3:!1});this.formRadio1=new Tte({radio1:new Ate(`Radio1`)})}setCheckBoxValue(p){let s=this.formCheck1.get(p)?.value,a=this.formCheck1.value;a[p]=!s,this.formCheck1.setValue(a)}setRadioValue(p){this.formRadio1.setValue({radio1:p})}static{this.ɵfac=function(s){return new(s||S$1)}}static{this.ɵcmp=A({type:S$1,selectors:[[`app-button-groups`]],decls:661,vars:53,consts:[[`xs`,`12`],[`href`,`components/button-group`,`title`,`Button Group`],[1,`mb-4`],[`href`,`components/button-group`],[`aria-label`,`Basic example`,`role`,`group`],[`cButton`,``,`color`,`primary`],[`cButton`,``,`color`,`primary`,3,`active`,`routerLink`],[`cButton`,``,`color`,`primary`,3,`routerLink`],[`href`,`components/button-group#mixed-styles`],[`aria-label`,`Basic mixed styles example`,`role`,`group`],[`cButton`,``,`color`,`danger`],[`cButton`,``,`color`,`warning`],[`cButton`,``,`color`,`success`],[`href`,`components/button-group#outlined-styles`],[`aria-label`,`Basic outlined example`,`role`,`group`],[`cButton`,``,`color`,`primary`,`variant`,`outline`],[`href`,`components/button-group#checkbox-and-radio-button-groups`],[3,`formGroup`],[`aria-label`,`Basic checkbox toggle button group`,`role`,`group`],[`formControlName`,`checkbox1`,`type`,`checkbox`,1,`btn-check`],[`cButton`,``,`cFormCheckLabel`,``,`variant`,`outline`,3,`click`],[`formControlName`,`checkbox2`,`type`,`checkbox`,1,`btn-check`],[`formControlName`,`checkbox3`,`type`,`checkbox`,1,`btn-check`],[1,`mb-3`],[`aria-label`,`Basic radio toggle button group`,`role`,`group`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio1`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio2`,1,`btn-check`],[`formControlName`,`radio1`,`type`,`radio`,`value`,`Radio3`,1,`btn-check`],[`href`,`components/button-group#button-toolbar`],[`aria-label`,`Toolbar with button groups`,`role`,`group`],[`aria-label`,`First group`,`role`,`group`,1,`me-2`],[`aria-label`,`Second group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`secondary`],[`aria-label`,`Third group`,`role`,`group`,1,`me-2`],[`cButton`,``,`color`,`info`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`mb-3`],[`cButton`,``,`color`,`secondary`,`variant`,`outline`],[`cInputGroupText`,``],[`aria-describedby`,`btnGroupAddon`,`aria-label`,`Input group example`,`cFormControl`,``,`placeholder`,`Input group example`],[`aria-label`,`Toolbar with button groups`,`role`,`group`,1,`justify-content-between`],[`href`,`components/button-group#sizing`],[`aria-label`,`Large button group`,`role`,`group`,`size`,`lg`,1,`m-1`],[`cButton`,``,`color`,`dark`,`variant`,`outline`],[`aria-label`,`Default button group`,`role`,`group`,1,`m-1`],[`aria-label`,`Small button group`,`role`,`group`,`size`,`sm`,1,`m-1`],[1,`text-body-secondary`,`small`],[`href`,`components/button-group#nesting`],[`aria-label`,`Button group with nested dropdown`,`role`,`group`],[`variant`,`btn-group`],[`cButton`,``,`cDropdownToggle`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`cDropdownDivider`,``],[`href`,`components/button-group/#vertical-variation`],[`aria-label`,`Vertical button group`,`role`,`group`,3,`vertical`],[`cButton`,``,`color`,`dark`],[`placement`,`right-start`,`variant`,`btn-group`],[`cDropdownMenu`,``,`dark`,``],[`cButton`,``,`cFormCheckLabel`,``,`color`,`danger`,`variant`,`outline`,3,`click`]],template:function(s,a){s&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular Button Group`),L(),ye(12,` `),F(13,`span`),ye(14,`Basic example`),L(),ye(15,`
      `),L(),ye(16,`
      `),F(17,`c-card-body`),ye(18,`
        `),F(19,`p`),ye(20,`
          Wrap a series of `),F(21,`code`),ye(22,`<CButton>`),L(),ye(23,` components in
          `),F(24,`code`),ye(25,`<c-button-group>`),L(),ye(26,`.
        `),L(),ye(27,`
        `),F(28,`app-docs-example`,3),ye(29,`
          `),F(30,`c-button-group`,4),ye(31,`
            `),F(32,`button`,5),ye(33,`Left`),L(),ye(34,`
            `),F(35,`button`,5),ye(36,`Middle`),L(),ye(37,`
            `),F(38,`button`,5),ye(39,`Right`),L(),ye(40,`
          `),L(),ye(41,`
        `),L(),ye(42,`
        `),F(43,`p`),ye(44,`
          These classes can also be added to groups of links, as an alternative to the
          `),F(45,`code`),ye(46,`<CNav>`),L(),ye(47,` components.
        `),L(),ye(48,`
        `),F(49,`app-docs-example`,3),ye(50,`
          `),F(51,`c-button-group`),ye(52,`
            `),F(53,`a`,6),ye(54,`
              Active link
            `),L(),ye(55,`
            `),F(56,`a`,7),ye(57,`
              Link
            `),L(),ye(58,`
            `),F(59,`a`,7),ye(60,`
              Link
            `),L(),ye(61,`
          `),L(),ye(62,`
        `),L(),ye(63,`
      `),L(),ye(64,`
    `),L(),ye(65,`
  `),L(),ye(66,`
  `),F(67,`c-col`,0),ye(68,`
    `),F(69,`c-card`,2),ye(70,`
      `),F(71,`c-card-header`),ye(72,`
        `),F(73,`strong`),ye(74,`Angular Button Group`),L(),ye(75,` `),F(76,`span`),ye(77,`Mixed styles`),L(),ye(78,`
      `),L(),ye(79,`
      `),F(80,`c-card-body`),ye(81,`
        `),F(82,`app-docs-example`,8),ye(83,`
          `),F(84,`c-button-group`,9),ye(85,`
            `),F(86,`button`,10),ye(87,`Left`),L(),ye(88,`
            `),F(89,`button`,11),ye(90,`Middle`),L(),ye(91,`
            `),F(92,`button`,12),ye(93,`Right`),L(),ye(94,`
          `),L(),ye(95,`
        `),L(),ye(96,`
      `),L(),ye(97,`
    `),L(),ye(98,`
  `),L(),ye(99,`
  `),F(100,`c-col`,0),ye(101,`
    `),F(102,`c-card`,2),ye(103,`
      `),F(104,`c-card-header`),ye(105,`
        `),F(106,`strong`),ye(107,`Angular Button Group`),L(),ye(108,` `),F(109,`span`),ye(110,`Outlined styles`),L(),ye(111,`
      `),L(),ye(112,`
      `),F(113,`c-card-body`),ye(114,`
        `),F(115,`app-docs-example`,13),ye(116,`
          `),F(117,`c-button-group`,14),ye(118,`
            `),F(119,`button`,15),ye(120,`
              Left
            `),L(),ye(121,`
            `),F(122,`button`,15),ye(123,`
              Middle
            `),L(),ye(124,`
            `),F(125,`button`,15),ye(126,`
              Right
            `),L(),ye(127,`
          `),L(),ye(128,`
        `),L(),ye(129,`
      `),L(),ye(130,`
    `),L(),ye(131,`
  `),L(),ye(132,`
  `),F(133,`c-col`,0),ye(134,`
    `),F(135,`c-card`,2),ye(136,`
      `),F(137,`c-card-header`),ye(138,`
        `),F(139,`strong`),ye(140,`Angular Button Group`),L(),ye(141,` `),F(142,`span`),ye(143,`Checkbox and radio button groups`),L(),ye(144,`
      `),L(),ye(145,`
      `),F(146,`c-card-body`),ye(147,`
        `),F(148,`p`),ye(149,`
          Combine button-like checkbox and radio toggle buttons into a seamless looking button
          group.
        `),L(),ye(150,`
        `),F(151,`app-docs-example`,16),ye(152,`
          `),F(153,`form`,17),ye(154,`
            `),F(155,`c-button-group`,18),ye(156,`
              `),F(157,`input`,19),oF(),L(),ye(158,`
              `),F(159,`label`,20),ue(`click`,function(){return a.setCheckBoxValue(`checkbox1`)}),ye(160,`Checkbox 1`),L(),ye(161,`

              `),F(162,`input`,21),oF(),L(),ye(163,`
              `),F(164,`label`,20),ue(`click`,function(){return a.setCheckBoxValue(`checkbox2`)}),ye(165,`Checkbox 2`),L(),ye(166,`

              `),F(167,`input`,22),oF(),L(),ye(168,`
              `),F(169,`label`,20),ue(`click`,function(){return a.setCheckBoxValue(`checkbox3`)}),ye(170,`Checkbox
                3`),L(),ye(171,`
            `),L(),ye(172,`
          `),L(),ye(173,`
          `),Oe(174,`br`,23),ye(175,`
        `),L(),ye(176,`
        `),F(177,`app-docs-example`,16),ye(178,`
          `),F(179,`form`,17),ye(180,`
            `),F(181,`c-button-group`,24),ye(182,`
              `),F(183,`input`,25),oF(),L(),ye(184,`
              `),F(185,`label`,20),ue(`click`,function(){return a.setRadioValue(`Radio1`)}),ye(186,`Radio 1`),L(),ye(187,`

              `),F(188,`input`,26),oF(),L(),ye(189,`
              `),F(190,`label`,20),ue(`click`,function(){return a.setRadioValue(`Radio2`)}),ye(191,`Radio 2`),L(),ye(192,`

              `),F(193,`input`,27),oF(),L(),ye(194,`
              `),F(195,`label`,20),ue(`click`,function(){return a.setRadioValue(`Radio3`)}),ye(196,`Radio 3`),L(),ye(197,`
            `),L(),ye(198,`
          `),L(),ye(199,`
        `),L(),ye(200,`
      `),L(),ye(201,`
    `),L(),ye(202,`
  `),L(),ye(203,`
  `),F(204,`c-col`,0),ye(205,`
    `),F(206,`c-card`,2),ye(207,`
      `),F(208,`c-card-header`),ye(209,`
        `),F(210,`strong`),ye(211,`Angular Button Group`),L(),ye(212,` `),F(213,`span`),ye(214,`Button toolbar`),L(),ye(215,`
      `),L(),ye(216,`
      `),F(217,`c-card-body`),ye(218,`
        `),F(219,`p`),ye(220,`
          Join sets of button groups into button toolbars for more complicated components. Use
          utility classes as needed to space out groups, buttons, and more.
        `),L(),ye(221,`
        `),F(222,`app-docs-example`,28),ye(223,`
          `),F(224,`c-button-toolbar`,29),ye(225,`
            `),F(226,`c-button-group`,30),ye(227,`
              `),F(228,`button`,5),ye(229,`1`),L(),ye(230,`
              `),F(231,`button`,5),ye(232,`2`),L(),ye(233,`
              `),F(234,`button`,5),ye(235,`3`),L(),ye(236,`
              `),F(237,`button`,5),ye(238,`4`),L(),ye(239,`
            `),L(),ye(240,`
            `),F(241,`c-button-group`,31),ye(242,`
              `),F(243,`button`,32),ye(244,`5`),L(),ye(245,`
              `),F(246,`button`,32),ye(247,`6`),L(),ye(248,`
              `),F(249,`button`,32),ye(250,`7`),L(),ye(251,`
            `),L(),ye(252,`
            `),F(253,`c-button-group`,33),ye(254,`
              `),F(255,`button`,34),ye(256,`8`),L(),ye(257,`
            `),L(),ye(258,`
          `),L(),ye(259,`
        `),L(),ye(260,`
        `),F(261,`p`),ye(262,`
          Feel free to combine input groups with button groups in your toolbars. Similar to the
          example above, you\u2019ll likely need some utilities through to space items correctly.
        `),L(),ye(263,`
        `),F(264,`app-docs-example`,28),ye(265,`
          `),F(266,`c-button-toolbar`,35),ye(267,`
            `),F(268,`c-button-group`,30),ye(269,`
              `),F(270,`button`,36),ye(271,`
                1
              `),L(),ye(272,`
              `),F(273,`button`,36),ye(274,`
                2
              `),L(),ye(275,`
              `),F(276,`button`,36),ye(277,`
                3
              `),L(),ye(278,`
              `),F(279,`button`,36),ye(280,`
                4
              `),L(),ye(281,`
            `),L(),ye(282,`
            `),F(283,`c-input-group`),ye(284,`
              `),F(285,`span`,37),ye(286,`@`),L(),ye(287,`
              `),Oe(288,`input`,38),ye(289,`
            `),L(),ye(290,`
          `),L(),ye(291,`
          `),F(292,`c-button-toolbar`,39),ye(293,`
            `),F(294,`c-button-group`,30),ye(295,`
              `),F(296,`button`,36),ye(297,`
                1
              `),L(),ye(298,`
              `),F(299,`button`,36),ye(300,`
                2
              `),L(),ye(301,`
              `),F(302,`button`,36),ye(303,`
                3
              `),L(),ye(304,`
              `),F(305,`button`,36),ye(306,`
                4
              `),L(),ye(307,`
            `),L(),ye(308,`
            `),F(309,`c-input-group`),ye(310,`
              `),F(311,`span`,37),ye(312,`@`),L(),ye(313,`
              `),Oe(314,`input`,38),ye(315,`
            `),L(),ye(316,`
          `),L(),ye(317,`
        `),L(),ye(318,`
      `),L(),ye(319,`
    `),L(),ye(320,`
  `),L(),ye(321,`
  `),F(322,`c-col`,0),ye(323,`
    `),F(324,`c-card`,2),ye(325,`
      `),F(326,`c-card-header`),ye(327,`
        `),F(328,`strong`),ye(329,`Angular Button Group`),L(),ye(330,` `),F(331,`span`),ye(332,`Sizing`),L(),ye(333,`
      `),L(),ye(334,`
      `),F(335,`c-card-body`),ye(336,`
        `),F(337,`p`),ye(338,`
          Alternatively, of implementing button sizing classes to each button in a group, set
          `),F(339,`code`),ye(340,`size`),L(),ye(341,` property to all `),F(342,`code`),ye(343,`<c-button-group>`),L(),ye(344,`'s, including
          each one when nesting multiple groups.
        `),L(),ye(345,`
        `),F(346,`app-docs-example`,40),ye(347,`
          `),F(348,`c-button-group`,41),ye(349,`
            `),F(350,`button`,42),ye(351,`
              Left
            `),L(),ye(352,`
            `),F(353,`button`,42),ye(354,`
              Middle
            `),L(),ye(355,`
            `),F(356,`button`,42),ye(357,`
              Right
            `),L(),ye(358,`
          `),L(),ye(359,`
          `),Oe(360,`br`),ye(361,`
          `),F(362,`c-button-group`,43),ye(363,`
            `),F(364,`button`,42),ye(365,`
              Left
            `),L(),ye(366,`
            `),F(367,`button`,42),ye(368,`
              Middle
            `),L(),ye(369,`
            `),F(370,`button`,42),ye(371,`
              Right
            `),L(),ye(372,`
          `),L(),ye(373,`
          `),Oe(374,`br`),ye(375,`
          `),F(376,`c-button-group`,44),ye(377,`
            `),F(378,`button`,42),ye(379,`
              Left
            `),L(),ye(380,`
            `),F(381,`button`,42),ye(382,`
              Middle
            `),L(),ye(383,`
            `),F(384,`button`,42),ye(385,`
              Right
            `),L(),ye(386,`
          `),L(),ye(387,`
        `),L(),ye(388,`
      `),L(),ye(389,`
    `),L(),ye(390,`
  `),L(),ye(391,`
  `),F(392,`c-col`,0),ye(393,`
    `),F(394,`c-card`,2),ye(395,`
      `),F(396,`c-card-header`),ye(397,`
        `),F(398,`strong`),ye(399,`Angular Button Group`),L(),ye(400,` `),F(401,`span`),ye(402,`Nesting`),L(),ye(403,`
      `),L(),ye(404,`
      `),F(405,`c-card-body`),ye(406,`
        `),F(407,`p`,45),ye(408,`
          Put a `),F(409,`code`),ye(410,`<c-button-group>`),L(),ye(411,` inside another
          `),F(412,`code`),ye(413,`<c-button-group>`),L(),ye(414,` when you need dropdown menus combined with a series
          of buttons.
        `),L(),ye(415,`
        `),F(416,`app-docs-example`,46),ye(417,`
          `),F(418,`c-button-group`,47),ye(419,`
            `),F(420,`button`,5),ye(421,`1`),L(),ye(422,`
            `),F(423,`button`,5),ye(424,`2`),L(),ye(425,`
            `),F(426,`c-dropdown`,48),ye(427,`
              `),F(428,`button`,49),ye(429,`
                Dropdown
              `),L(),ye(430,`
              `),F(431,`ul`,50),ye(432,`
                `),F(433,`li`)(434,`a`,51),ye(435,`Action`),L()(),ye(436,`
                `),F(437,`li`)(438,`a`,51),ye(439,`Another action`),L()(),ye(440,`
                `),F(441,`li`)(442,`a`,51),ye(443,`Something else here`),L()(),ye(444,`
                `),Oe(445,`li`,52),ye(446,`
                `),F(447,`li`)(448,`a`,51),ye(449,`Separated link`),L()(),ye(450,`
              `),L(),ye(451,`
            `),L(),ye(452,`
          `),L(),ye(453,`
        `),L(),ye(454,`
      `),L(),ye(455,`
    `),L(),ye(456,`
  `),L(),ye(457,`
  `),F(458,`c-col`,0),ye(459,`
    `),F(460,`c-card`,2),ye(461,`
      `),F(462,`c-card-header`),ye(463,`
        `),F(464,`strong`),ye(465,`Angular Button Group`),L(),ye(466,` `),F(467,`span`),ye(468,`Vertical variation`),L(),ye(469,`
      `),L(),ye(470,`
      `),F(471,`c-card-body`),ye(472,`
        `),F(473,`p`,45),ye(474,`
          Create a set of buttons that appear vertically stacked rather than horizontally.
          `),F(475,`strong`),ye(476,`Split button dropdowns are not supported here.`),L(),ye(477,`
        `),L(),ye(478,`
        `),F(479,`app-docs-example`,53),ye(480,`
          `),F(481,`c-button-group`,54),ye(482,`
            `),F(483,`button`,55),ye(484,`Button`),L(),ye(485,`
            `),F(486,`button`,55),ye(487,`Button`),L(),ye(488,`
            `),F(489,`button`,55),ye(490,`Button`),L(),ye(491,`
            `),F(492,`button`,55),ye(493,`Button`),L(),ye(494,`
            `),F(495,`button`,55),ye(496,`Button`),L(),ye(497,`
            `),F(498,`button`,55),ye(499,`Button`),L(),ye(500,`
            `),F(501,`button`,55),ye(502,`Button`),L(),ye(503,`
          `),L(),ye(504,`
          `),Oe(505,`br`),ye(506,`
        `),L(),ye(507,`
        `),F(508,`app-docs-example`,53),ye(509,`
          `),F(510,`c-button-group`,54),ye(511,`
            `),F(512,`button`,5),ye(513,`Button`),L(),ye(514,`
            `),F(515,`button`,5),ye(516,`Button`),L(),ye(517,`
            `),F(518,`c-dropdown`,48),ye(519,`
              `),F(520,`button`,49),ye(521,`
                Dropdown
              `),L(),ye(522,`
              `),F(523,`ul`,50),ye(524,`
                `),F(525,`li`)(526,`a`,51),ye(527,`Action`),L()(),ye(528,`
                `),F(529,`li`)(530,`a`,51),ye(531,`Another action`),L()(),ye(532,`
                `),F(533,`li`)(534,`a`,51),ye(535,`Something else here`),L()(),ye(536,`
                `),Oe(537,`li`,52),ye(538,`
                `),F(539,`li`)(540,`a`,51),ye(541,`Separated link`),L()(),ye(542,`
              `),L(),ye(543,`
            `),L(),ye(544,`
            `),F(545,`button`,5),ye(546,`Button`),L(),ye(547,`
            `),F(548,`button`,5),ye(549,`Button`),L(),ye(550,`
            `),F(551,`c-dropdown`,48),ye(552,`
              `),F(553,`button`,49),ye(554,`
                Dropdown
              `),L(),ye(555,`
              `),F(556,`ul`,50),ye(557,`
                `),F(558,`li`)(559,`a`,51),ye(560,`Action`),L()(),ye(561,`
                `),F(562,`li`)(563,`a`,51),ye(564,`Another action`),L()(),ye(565,`
                `),F(566,`li`)(567,`a`,51),ye(568,`Something else here`),L()(),ye(569,`
                `),Oe(570,`li`,52),ye(571,`
                `),F(572,`li`)(573,`a`,51),ye(574,`Separated link`),L()(),ye(575,`
              `),L(),ye(576,`
            `),L(),ye(577,`
            `),F(578,`c-dropdown`,56),ye(579,`
              `),F(580,`button`,49),ye(581,`
                Dropdown
              `),L(),ye(582,`
              `),F(583,`ul`,57),ye(584,`
                `),F(585,`li`)(586,`a`,51),ye(587,`Action`),L()(),ye(588,`
                `),F(589,`li`)(590,`a`,51),ye(591,`Another action`),L()(),ye(592,`
                `),F(593,`li`)(594,`a`,51),ye(595,`Something else here`),L()(),ye(596,`
                `),Oe(597,`li`,52),ye(598,`
                `),F(599,`li`)(600,`a`,51),ye(601,`Separated link`),L()(),ye(602,`
              `),L(),ye(603,`
            `),L(),ye(604,`
            `),F(605,`c-dropdown`,48),ye(606,`
              `),F(607,`button`,49),ye(608,`
                Dropdown
              `),L(),ye(609,`
              `),F(610,`ul`,50),ye(611,`
                `),F(612,`li`)(613,`a`,51),ye(614,`Action`),L()(),ye(615,`
                `),F(616,`li`)(617,`a`,51),ye(618,`Another action`),L()(),ye(619,`
                `),F(620,`li`)(621,`a`,51),ye(622,`Something else here`),L()(),ye(623,`
                `),Oe(624,`li`,52),ye(625,`
                `),F(626,`li`)(627,`a`,51),ye(628,`Separated link`),L()(),ye(629,`
              `),L(),ye(630,`
            `),L(),ye(631,`
          `),L(),ye(632,`
        `),L(),ye(633,`
        `),F(634,`app-docs-example`,53),ye(635,`
          `),F(636,`form`,17),ye(637,`
            `),F(638,`c-button-group`,54),ye(639,`
              `),F(640,`input`,25),oF(),L(),ye(641,`
              `),F(642,`label`,58),ue(`click`,function(){return a.setRadioValue(`Radio1`)}),ye(643,`Radio 1`),L(),ye(644,`

              `),F(645,`input`,26),oF(),L(),ye(646,`
              `),F(647,`label`,58),ue(`click`,function(){return a.setRadioValue(`Radio2`)}),ye(648,`Radio 2`),L(),ye(649,`

              `),F(650,`input`,27),oF(),L(),ye(651,`
              `),F(652,`label`,58),ue(`click`,function(){return a.setRadioValue(`Radio3`)}),ye(653,`Radio
                3`),L(),ye(654,`
            `),L(),ye(655,`
          `),L(),ye(656,`
        `),L(),ye(657,`
      `),L(),ye(658,`
    `),L(),ye(659,`
  `),L(),ye(660,`
`),L()),s&2&&(S(53),$(`active`,!0)(`routerLink`,vn(30,l)),S(3),$(`routerLink`,vn(31,l)),S(3),$(`routerLink`,vn(32,l)),S(94),$(`formGroup`,a.formCheck1),S(4),aF(),S(5),aF(),S(5),aF(),S(12),$(`formGroup`,a.formRadio1),S(4),aF(),S(5),aF(),S(5),aF(),S(241),$(`routerLink`,vn(33,l)),S(4),$(`routerLink`,vn(34,l)),S(4),$(`routerLink`,vn(35,l)),S(6),$(`routerLink`,vn(36,l)),S(33),$(`vertical`,!0),S(29),$(`vertical`,!0),S(16),$(`routerLink`,vn(37,l)),S(4),$(`routerLink`,vn(38,l)),S(4),$(`routerLink`,vn(39,l)),S(6),$(`routerLink`,vn(40,l)),S(19),$(`routerLink`,vn(41,l)),S(4),$(`routerLink`,vn(42,l)),S(4),$(`routerLink`,vn(43,l)),S(6),$(`routerLink`,vn(44,l)),S(13),$(`routerLink`,vn(45,l)),S(4),$(`routerLink`,vn(46,l)),S(4),$(`routerLink`,vn(47,l)),S(6),$(`routerLink`,vn(48,l)),S(13),$(`routerLink`,vn(49,l)),S(4),$(`routerLink`,vn(50,l)),S(4),$(`routerLink`,vn(51,l)),S(6),$(`routerLink`,vn(52,l)),S(9),$(`formGroup`,a.formRadio1),S(2),$(`vertical`,!0),S(2),aF(),S(5),aF(),S(5),aF())},dependencies:[Hle,UU,Za,DU,Xa,E,cle,mU,fi,Pte,xte,PN,pH,ZH,wte,Ete,WH,t2,vx,ule,Ble,jle,xle,Nx,gx,Rp,mx,wle,c],encapsulation:2})}};export{X as ButtonGroupsComponent};