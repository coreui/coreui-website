import{t as E}from"./chunk-BLt3FQsT.js";import{t as c}from"./chunk-CXdC_GaG.js";import{Bt as S,Fr as kU,Gt as U,It as RU,Ot as Qa,Rt as Rle,Vt as Sle,Yn as dU,Zi as vx,_t as Oe,bt as Op,h as Ce,i as A,it as L,pn as Ya,ri as nx,si as oi,vr as gn,vt as Ole,xt as P,zi as tx}from"./main-R4IOPQFF.js";var l=()=>[];var w=class d{static{this.ɵfac=function(m){return new(m||d)}}static{this.ɵcmp=A({type:d,selectors:[[`app-navs`]],decls:682,vars:124,consts:[[`xs`,`12`],[`href`,`components/nav`,`title`,`Nav`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/nav#base-nav`],[`cNavLink`,``,3,`active`,`routerLink`],[`cNavLink`,``,3,`routerLink`],[`cNavLink`,``,3,`disabled`,`routerLink`],[1,`text-body-secondary`,`small`,`mt-3`],[`role`,`navigation`],[`href`,`https://coreui.io/docs/layout/grid/#horizontal-alignment`],[`href`,`components/nav#horizontal-alignment`],[1,`justify-content-center`],[1,`justify-content-end`],[`href`,`components/nav#vertical`],[1,`flex-column`],[`href`,`components/nav#tabs`],[`variant`,`tabs`],[`href`,`components/nav#pills`],[`variant`,`pills`],[`href`,`components/nav#Underline`],[`variant`,`underline`],[`href`,`components/nav#fill-and-justify`],[`layout`,`fill`,`variant`,`pills`],[`layout`,`justified`,`variant`,`pills`],[`href`,`https://coreui.io/docs/utilities/flex`],[`href`,`components/nav#working-with-flex-utilities`],[`role`,`navigation`,`variant`,`pills`,1,`flex-column`,`flex-sm-row`],[`href`,`components/nav#tabs-with-dropdowns`],[`variant`,`nav-item`],[`cDropdownToggle`,``,`href`,``,`cNavLink`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`href`,`components/nav#pills-with-dropdowns`],[`cNavLink`,``,3,`active`],[`cDropdownToggle`,``,`href`,``],[`cNavLink`,``],[`cNavLink`,``,3,`disabled`]],template:function(m,N){m&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Oe(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Navs`),L(),Ce(12,` `),P(13,`small`),Ce(14,`Base navs`),L(),Ce(15,`
      `),L(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          The base `),P(21,`code`),Ce(22,`c-nav`),L(),Ce(23,` component is built with flexbox and provide a strong
          foundation for building all types of navigation components. It includes some style
          overrides (for working with lists), some link padding for larger hit areas, and basic
          [disabled]="true" styling.
        `),L(),Ce(24,`
        `),P(25,`app-docs-example`,4),Ce(26,`
          `),P(27,`c-nav`),Ce(28,`
            `),P(29,`c-nav-item`),Ce(30,`
              `),P(31,`a`,5),Ce(32,`
                Active
              `),L(),Ce(33,`
            `),L(),Ce(34,`
            `),P(35,`c-nav-item`),Ce(36,`
              `),P(37,`a`,6),Ce(38,`Link`),L(),Ce(39,`
            `),L(),Ce(40,`
            `),P(41,`c-nav-item`),Ce(42,`
              `),P(43,`a`,6),Ce(44,`Link`),L(),Ce(45,`
            `),L(),Ce(46,`
            `),P(47,`c-nav-item`),Ce(48,`
              `),P(49,`a`,7),Ce(50,`
                Disabled
              `),L(),Ce(51,`
            `),L(),Ce(52,`
          `),L(),Ce(53,`
        `),L(),Ce(54,`
        `),P(55,`p`,8),Ce(56,`
          Classes are used throughout, so your markup can be super flexible. Use
          `),P(57,`code`),Ce(58,`c-nav-item`),L(),Ce(59,` like above, or roll your own with a `),P(60,`code`),Ce(61,`<c-nav>`),L(),Ce(62,` element. Because
          the `),P(63,`code`),Ce(64,`.nav`),L(),Ce(65,` uses `),P(66,`code`),Ce(67,`display: flex`),L(),Ce(68,`, the `),P(69,`code`),Ce(70,`cNavLink`),L(),Ce(71,` behaves the same as `),P(72,`code`),Ce(73,`c-nav-item`),L(),Ce(74,`
          would, but
          without the extra markup.
        `),L(),Ce(75,`
        `),P(76,`app-docs-example`,4),Ce(77,`
          `),P(78,`c-nav`,9),Ce(79,`
            `),P(80,`a`,5),Ce(81,`
              Active
            `),L(),Ce(82,`
            `),P(83,`a`,6),Ce(84,`Link`),L(),Ce(85,`
            `),P(86,`a`,6),Ce(87,`Link`),L(),Ce(88,`
            `),P(89,`a`,7),Ce(90,`
              Disabled
            `),L(),Ce(91,`
          `),L(),Ce(92,`
        `),L(),Ce(93,`
      `),L(),Ce(94,`
    `),L(),Ce(95,`
  `),L(),Ce(96,`
  `),P(97,`c-col`,0),Ce(98,`
    `),P(99,`c-card`,2),Ce(100,`
      `),P(101,`c-card-header`),Ce(102,`
        `),P(103,`strong`),Ce(104,`Angular Navs`),L(),Ce(105,` `),P(106,`small`),Ce(107,`Horizontal alignment`),L(),Ce(108,`
      `),L(),Ce(109,`
      `),P(110,`c-card-body`),Ce(111,`
        `),P(112,`p`,3),Ce(113,`
          Change the horizontal alignment of your nav with
          `),P(114,`a`,10),Ce(115,`
            flexbox utilities
          `),L(),Ce(116,`
          . By default, navs are left-aligned, but you can easily change them to center or right
          aligned.
        `),L(),Ce(117,`
        `),P(118,`p`,3),Ce(119,`
          Centered with `),P(120,`code`),Ce(121,`.justify-content-center`),L(),Ce(122,`:
        `),L(),Ce(123,`
        `),P(124,`app-docs-example`,11),Ce(125,`
          `),P(126,`c-nav`,12),Ce(127,`
            `),P(128,`c-nav-item`),Ce(129,`
              `),P(130,`a`,5),Ce(131,`
                Active
              `),L(),Ce(132,`
            `),L(),Ce(133,`
            `),P(134,`c-nav-item`),Ce(135,`
              `),P(136,`a`,6),Ce(137,`Link`),L(),Ce(138,`
            `),L(),Ce(139,`
            `),P(140,`c-nav-item`),Ce(141,`
              `),P(142,`a`,6),Ce(143,`Link`),L(),Ce(144,`
            `),L(),Ce(145,`
            `),P(146,`c-nav-item`),Ce(147,`
              `),P(148,`a`,7),Ce(149,`
                Disabled
              `),L(),Ce(150,`
            `),L(),Ce(151,`
          `),L(),Ce(152,`
        `),L(),Ce(153,`
        `),P(154,`p`,3),Ce(155,`
          Right-aligned with `),P(156,`code`),Ce(157,`.justify-content-end`),L(),Ce(158,`:
        `),L(),Ce(159,`
        `),P(160,`app-docs-example`,4),Ce(161,`
          `),P(162,`c-nav`,13),Ce(163,`
            `),P(164,`c-nav-item`),Ce(165,`
              `),P(166,`a`,5),Ce(167,`
                Active
              `),L(),Ce(168,`
            `),L(),Ce(169,`
            `),P(170,`c-nav-item`),Ce(171,`
              `),P(172,`a`,6),Ce(173,`Link`),L(),Ce(174,`
            `),L(),Ce(175,`
            `),P(176,`c-nav-item`),Ce(177,`
              `),P(178,`a`,6),Ce(179,`Link`),L(),Ce(180,`
            `),L(),Ce(181,`
            `),P(182,`c-nav-item`),Ce(183,`
              `),P(184,`a`,7),Ce(185,`
                Disabled
              `),L(),Ce(186,`
            `),L(),Ce(187,`
          `),L(),Ce(188,`
        `),L(),Ce(189,`
      `),L(),Ce(190,`
    `),L(),Ce(191,`
  `),L(),Ce(192,`
  `),P(193,`c-col`,0),Ce(194,`
    `),P(195,`c-card`,2),Ce(196,`
      `),P(197,`c-card-header`),Ce(198,`
        `),P(199,`strong`),Ce(200,`Angular Navs`),L(),Ce(201,` `),P(202,`small`),Ce(203,`Vertical`),L(),Ce(204,`
      `),L(),Ce(205,`
      `),P(206,`c-card-body`),Ce(207,`
        `),P(208,`p`,3),Ce(209,`
          Stack your navigation by changing the flex item direction with the
          `),P(210,`code`),Ce(211,`.flex-column`),L(),Ce(212,` utility. Need to stack them on some viewports but not
          others? Use the responsive versions (e.g., `),P(213,`code`),Ce(214,`.flex-sm-column`),L(),Ce(215,`).
        `),L(),Ce(216,`
        `),P(217,`app-docs-example`,14),Ce(218,`
          `),P(219,`c-nav`,15),Ce(220,`
            `),P(221,`c-nav-item`),Ce(222,`
              `),P(223,`a`,5),Ce(224,`
                Active
              `),L(),Ce(225,`
            `),L(),Ce(226,`
            `),P(227,`c-nav-item`),Ce(228,`
              `),P(229,`a`,6),Ce(230,`Link`),L(),Ce(231,`
            `),L(),Ce(232,`
            `),P(233,`c-nav-item`),Ce(234,`
              `),P(235,`a`,6),Ce(236,`Link`),L(),Ce(237,`
            `),L(),Ce(238,`
            `),P(239,`c-nav-item`),Ce(240,`
              `),P(241,`a`,7),Ce(242,`
                Disabled
              `),L(),Ce(243,`
            `),L(),Ce(244,`
          `),L(),Ce(245,`
        `),L(),Ce(246,`
      `),L(),Ce(247,`
    `),L(),Ce(248,`
  `),L(),Ce(249,`
  `),P(250,`c-col`,0),Ce(251,`
    `),P(252,`c-card`,2),Ce(253,`
      `),P(254,`c-card-header`),Ce(255,`
        `),P(256,`strong`),Ce(257,`Angular Navs`),L(),Ce(258,` `),P(259,`small`),Ce(260,`Tabs`),L(),Ce(261,`
      `),L(),Ce(262,`
      `),P(263,`c-card-body`),Ce(264,`
        `),P(265,`p`,3),Ce(266,`
          Take the basic nav from above and add the `),P(267,`code`),Ce(268,`variant="tabs"`),L(),Ce(269,` class
          to generate a tabbed interface
        `),L(),Ce(270,`
        `),P(271,`app-docs-example`,16),Ce(272,`
          `),P(273,`c-nav`,17),Ce(274,`
            `),P(275,`c-nav-item`),Ce(276,`
              `),P(277,`a`,5),Ce(278,`
                Active
              `),L(),Ce(279,`
            `),L(),Ce(280,`
            `),P(281,`c-nav-item`),Ce(282,`
              `),P(283,`a`,6),Ce(284,`Link`),L(),Ce(285,`
            `),L(),Ce(286,`
            `),P(287,`c-nav-item`),Ce(288,`
              `),P(289,`a`,6),Ce(290,`Link`),L(),Ce(291,`
            `),L(),Ce(292,`
            `),P(293,`c-nav-item`),Ce(294,`
              `),P(295,`a`,7),Ce(296,`
                Disabled
              `),L(),Ce(297,`
            `),L(),Ce(298,`
          `),L(),Ce(299,`
        `),L(),Ce(300,`
      `),L(),Ce(301,`
    `),L(),Ce(302,`
  `),L(),Ce(303,`
  `),P(304,`c-col`,0),Ce(305,`
    `),P(306,`c-card`,2),Ce(307,`
      `),P(308,`c-card-header`),Ce(309,`
        `),P(310,`strong`),Ce(311,`Angular Navs`),L(),Ce(312,` `),P(313,`small`),Ce(314,`Pills`),L(),Ce(315,`
      `),L(),Ce(316,`
      `),P(317,`c-card-body`),Ce(318,`
        `),P(319,`p`,3),Ce(320,`
          Take that same HTML, but use `),P(321,`code`),Ce(322,`variant="pills"`),L(),Ce(323,` instead:
        `),L(),Ce(324,`
        `),P(325,`app-docs-example`,18),Ce(326,`
          `),P(327,`c-nav`,19),Ce(328,`
            `),P(329,`c-nav-item`),Ce(330,`
              `),P(331,`a`,5),Ce(332,`
                Active
              `),L(),Ce(333,`
            `),L(),Ce(334,`
            `),P(335,`c-nav-item`),Ce(336,`
              `),P(337,`a`,6),Ce(338,`Link`),L(),Ce(339,`
            `),L(),Ce(340,`
            `),P(341,`c-nav-item`),Ce(342,`
              `),P(343,`a`,6),Ce(344,`Link`),L(),Ce(345,`
            `),L(),Ce(346,`
            `),P(347,`c-nav-item`),Ce(348,`
              `),P(349,`a`,7),Ce(350,`
                Disabled
              `),L(),Ce(351,`
            `),L(),Ce(352,`
          `),L(),Ce(353,`
        `),L(),Ce(354,`
      `),L(),Ce(355,`
    `),L(),Ce(356,`
  `),L(),Ce(357,`
  `),P(358,`c-col`,0),Ce(359,`
    `),P(360,`c-card`,2),Ce(361,`
      `),P(362,`c-card-header`),Ce(363,`
        `),P(364,`strong`),Ce(365,`Angular Navs`),L(),Ce(366,` `),P(367,`small`),Ce(368,`Underline`),L(),Ce(369,`
      `),L(),Ce(370,`
      `),P(371,`c-card-body`),Ce(372,`
        `),P(373,`p`,3),Ce(374,`
          Take that same HTML, but use `),P(375,`code`),Ce(376,`variant="Underline"`),L(),Ce(377,` instead:
        `),L(),Ce(378,`
        `),P(379,`app-docs-example`,20),Ce(380,`
          `),P(381,`c-nav`,21),Ce(382,`
            `),P(383,`c-nav-item`),Ce(384,`
              `),P(385,`a`,5),Ce(386,`
                Active
              `),L(),Ce(387,`
            `),L(),Ce(388,`
            `),P(389,`c-nav-item`),Ce(390,`
              `),P(391,`a`,6),Ce(392,`Link`),L(),Ce(393,`
            `),L(),Ce(394,`
            `),P(395,`c-nav-item`),Ce(396,`
              `),P(397,`a`,6),Ce(398,`Link`),L(),Ce(399,`
            `),L(),Ce(400,`
            `),P(401,`c-nav-item`),Ce(402,`
              `),P(403,`a`,7),Ce(404,`
                Disabled
              `),L(),Ce(405,`
            `),L(),Ce(406,`
          `),L(),Ce(407,`
        `),L(),Ce(408,`
      `),L(),Ce(409,`
    `),L(),Ce(410,`
  `),L(),Ce(411,`
  `),P(412,`c-col`,0),Ce(413,`
    `),P(414,`c-card`,2),Ce(415,`
      `),P(416,`c-card-header`),Ce(417,`
        `),P(418,`strong`),Ce(419,`Angular Navs`),L(),Ce(420,` `),P(421,`small`),Ce(422,`Fill and justify`),L(),Ce(423,`
      `),L(),Ce(424,`
      `),P(425,`c-card-body`),Ce(426,`
        `),P(427,`p`,3),Ce(428,`
          Force your `),P(429,`code`),Ce(430,`.nav`),L(),Ce(431,`'s contents to extend the full available width one of
          two modifier classes. To proportionately fill all available space with your
          `),P(432,`code`),Ce(433,`.nav-item`),L(),Ce(434,`s, use `),P(435,`code`),Ce(436,`layout="fill"`),L(),Ce(437,`. Notice that all
          horizontal space is occupied, but not every nav item has the same width.
        `),L(),Ce(438,`
        `),P(439,`app-docs-example`,22),Ce(440,`
          `),P(441,`c-nav`,23),Ce(442,`
            `),P(443,`c-nav-item`),Ce(444,`
              `),P(445,`a`,5),Ce(446,`
                Active
              `),L(),Ce(447,`
            `),L(),Ce(448,`
            `),P(449,`c-nav-item`),Ce(450,`
              `),P(451,`a`,6),Ce(452,`Link`),L(),Ce(453,`
            `),L(),Ce(454,`
            `),P(455,`c-nav-item`),Ce(456,`
              `),P(457,`a`,6),Ce(458,`Link`),L(),Ce(459,`
            `),L(),Ce(460,`
            `),P(461,`c-nav-item`),Ce(462,`
              `),P(463,`a`,7),Ce(464,`
                Disabled
              `),L(),Ce(465,`
            `),L(),Ce(466,`
          `),L(),Ce(467,`
        `),L(),Ce(468,`
        `),P(469,`p`,3),Ce(470,`
          For equal-width elements, use `),P(471,`code`),Ce(472,`layout="justified"`),L(),Ce(473,`. All horizontal
          space will be occupied by nav links, but unlike the .nav-fill above, every nav item
          will be the same width.
        `),L(),Ce(474,`
        `),P(475,`app-docs-example`,22),Ce(476,`
          `),P(477,`c-nav`,24),Ce(478,`
            `),P(479,`c-nav-item`),Ce(480,`
              `),P(481,`a`,5),Ce(482,`
                Active
              `),L(),Ce(483,`
            `),L(),Ce(484,`
            `),P(485,`c-nav-item`),Ce(486,`
              `),P(487,`a`,6),Ce(488,`Link`),L(),Ce(489,`
            `),L(),Ce(490,`
            `),P(491,`c-nav-item`),Ce(492,`
              `),P(493,`a`,6),Ce(494,`Link`),L(),Ce(495,`
            `),L(),Ce(496,`
            `),P(497,`c-nav-item`),Ce(498,`
              `),P(499,`a`,7),Ce(500,`
                Disabled
              `),L(),Ce(501,`
            `),L(),Ce(502,`
          `),L(),Ce(503,`
        `),L(),Ce(504,`
      `),L(),Ce(505,`
    `),L(),Ce(506,`
  `),L(),Ce(507,`
  `),P(508,`c-col`,0),Ce(509,`
    `),P(510,`c-card`,2),Ce(511,`
      `),P(512,`c-card-header`),Ce(513,`
        `),P(514,`strong`),Ce(515,`Angular Navs`),L(),Ce(516,` `),P(517,`small`),Ce(518,`Working with flex utilities`),L(),Ce(519,`
      `),L(),Ce(520,`
      `),P(521,`c-card-body`),Ce(522,`
        `),P(523,`p`,3),Ce(524,`
          If you need responsive nav variations, consider using a series of
          `),P(525,`a`,25),Ce(526,`flexbox utilities`),L(),Ce(527,`. While more
          verbose, these utilities offer greater customization across responsive breakpoints. In
          the example below, our nav will be stacked on the lowest breakpoint, then adapt to a
          horizontal layout that fills the available width starting from the small breakpoint.
        `),L(),Ce(528,`
        `),P(529,`app-docs-example`,26),Ce(530,`
          `),P(531,`c-nav`,27),Ce(532,`
            `),P(533,`a`,5),Ce(534,`
              Active
            `),L(),Ce(535,`
            `),P(536,`a`,6),Ce(537,`Link`),L(),Ce(538,`
            `),P(539,`a`,6),Ce(540,`Link`),L(),Ce(541,`
            `),P(542,`a`,7),Ce(543,`
              Disabled
            `),L(),Ce(544,`
          `),L(),Ce(545,`
        `),L(),Ce(546,`
      `),L(),Ce(547,`
    `),L(),Ce(548,`
  `),L(),Ce(549,`
  `),P(550,`c-col`,0),Ce(551,`
    `),P(552,`c-card`,2),Ce(553,`
      `),P(554,`c-card-header`),Ce(555,`
        `),P(556,`strong`),Ce(557,`Angular Navs`),L(),Ce(558,` `),P(559,`small`),Ce(560,`Tabs with dropdowns`),L(),Ce(561,`
      `),L(),Ce(562,`
      `),P(563,`c-card-body`),Ce(564,`
        `),P(565,`app-docs-example`,28),Ce(566,`
          `),P(567,`c-nav`,17),Ce(568,`
            `),P(569,`c-nav-item`),Ce(570,`
              `),P(571,`button`,5),Ce(572,`
                Active
              `),L(),Ce(573,`
            `),L(),Ce(574,`
            `),P(575,`c-dropdown`,29),Ce(576,`
              `),P(577,`button`,30),Ce(578,`
                Dropdown button
              `),L(),Ce(579,`
              `),P(580,`ul`,31),Ce(581,`
                `),P(582,`li`),Ce(583,`
                  `),P(584,`button`,32),Ce(585,`Action`),L(),Ce(586,`
                `),L(),Ce(587,`
                `),P(588,`li`),Ce(589,`
                  `),P(590,`button`,32),Ce(591,`Another action`),L(),Ce(592,`
                `),L(),Ce(593,`
                `),P(594,`li`),Ce(595,`
                  `),P(596,`button`,32),Ce(597,`Something else here`),L(),Ce(598,`
                `),L(),Ce(599,`
              `),L(),Ce(600,`
            `),L(),Ce(601,`
            `),P(602,`c-nav-item`),Ce(603,`
              `),P(604,`button`,6),Ce(605,`Link`),L(),Ce(606,`
            `),L(),Ce(607,`
            `),P(608,`c-nav-item`),Ce(609,`
              `),P(610,`button`,7),Ce(611,`
                Disabled
              `),L(),Ce(612,`
            `),L(),Ce(613,`
          `),L(),Ce(614,`
        `),L(),Ce(615,`
      `),L(),Ce(616,`
    `),L(),Ce(617,`
  `),L(),Ce(618,`
  `),P(619,`c-col`,0),Ce(620,`
    `),P(621,`c-card`,2),Ce(622,`
      `),P(623,`c-card-header`),Ce(624,`
        `),P(625,`strong`),Ce(626,`Angular Navs`),L(),Ce(627,` `),P(628,`small`),Ce(629,`Pills with dropdowns`),L(),Ce(630,`
      `),L(),Ce(631,`
      `),P(632,`c-card-body`),Ce(633,`
        `),P(634,`app-docs-example`,33),Ce(635,`
          `),P(636,`c-nav`,19),Ce(637,`
            `),P(638,`c-nav-item`),Ce(639,`
              `),P(640,`a`,34),Ce(641,`
                Active
              `),L(),Ce(642,`
            `),L(),Ce(643,`
            `),P(644,`c-dropdown`,29),Ce(645,`
              `),P(646,`a`,35),Ce(647,`
                Dropdown button
              `),L(),Ce(648,`
              `),P(649,`ul`,31),Ce(650,`
                `),P(651,`li`)(652,`a`,32),Ce(653,`Action`),L()(),Ce(654,`
                `),P(655,`li`)(656,`a`,32),Ce(657,`Another action`),L()(),Ce(658,`
                `),P(659,`li`)(660,`a`,32),Ce(661,`Something else here`),L()(),Ce(662,`
              `),L(),Ce(663,`
            `),L(),Ce(664,`
            `),P(665,`c-nav-item`),Ce(666,`
              `),P(667,`a`,36),Ce(668,`Link`),L(),Ce(669,`
            `),L(),Ce(670,`
            `),P(671,`c-nav-item`),Ce(672,`
              `),P(673,`a`,37),Ce(674,`
                Disabled
              `),L(),Ce(675,`
            `),L(),Ce(676,`
          `),L(),Ce(677,`
        `),L(),Ce(678,`
      `),L(),Ce(679,`
    `),L(),Ce(680,`
  `),L(),Ce(681,`
`),L()),m&2&&(S(31),U(`active`,!0)(`routerLink`,gn(75,l)),S(6),U(`routerLink`,gn(76,l)),S(6),U(`routerLink`,gn(77,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(78,l)),S(31),U(`active`,!0)(`routerLink`,gn(79,l)),S(3),U(`routerLink`,gn(80,l)),S(3),U(`routerLink`,gn(81,l)),S(3),U(`disabled`,!0)(`routerLink`,gn(82,l)),S(41),U(`active`,!0)(`routerLink`,gn(83,l)),S(6),U(`routerLink`,gn(84,l)),S(6),U(`routerLink`,gn(85,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(86,l)),S(18),U(`active`,!0)(`routerLink`,gn(87,l)),S(6),U(`routerLink`,gn(88,l)),S(6),U(`routerLink`,gn(89,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(90,l)),S(39),U(`active`,!0)(`routerLink`,gn(91,l)),S(6),U(`routerLink`,gn(92,l)),S(6),U(`routerLink`,gn(93,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(94,l)),S(36),U(`active`,!0)(`routerLink`,gn(95,l)),S(6),U(`routerLink`,gn(96,l)),S(6),U(`routerLink`,gn(97,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(98,l)),S(36),U(`active`,!0)(`routerLink`,gn(99,l)),S(6),U(`routerLink`,gn(100,l)),S(6),U(`routerLink`,gn(101,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(102,l)),S(36),U(`active`,!0),S(18),U(`disabled`,!0),S(42),U(`active`,!0)(`routerLink`,gn(103,l)),S(6),U(`routerLink`,gn(104,l)),S(6),U(`routerLink`,gn(105,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(106,l)),S(18),U(`active`,!0)(`routerLink`,gn(107,l)),S(6),U(`routerLink`,gn(108,l)),S(6),U(`routerLink`,gn(109,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(110,l)),S(34),U(`active`,!0)(`routerLink`,gn(111,l)),S(3),U(`routerLink`,gn(112,l)),S(3),U(`routerLink`,gn(113,l)),S(3),U(`disabled`,!0)(`routerLink`,gn(114,l)),S(29),U(`active`,!0)(`routerLink`,gn(115,l)),S(13),U(`routerLink`,gn(116,l)),S(6),U(`routerLink`,gn(117,l)),S(6),U(`routerLink`,gn(118,l)),S(8),U(`routerLink`,gn(119,l)),S(6),U(`disabled`,!0)(`routerLink`,gn(120,l)),S(30),U(`active`,!0),S(12),U(`routerLink`,gn(121,l)),S(4),U(`routerLink`,gn(122,l)),S(4),U(`routerLink`,gn(123,l)),S(13),U(`disabled`,!0))},dependencies:[Sle,RU,Ya,dU,Qa,E,Ole,Rle,kU,oi,vx,tx,Op,nx,c],encapsulation:2})}};export{w as NavsComponent};