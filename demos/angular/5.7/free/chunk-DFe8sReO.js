import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{At as PU,Cn as Za,E as Ele,Ki as ui,Lr as kU,M as Fle,Ot as P,Rr as kle,Tt as Op,Yi as ux,Zn as cx,a as A,dn as Xa,ea as vn,gt as Mx,h as Ce,l as B,na as w$1,t as $,vi as pU,zt as Re}from"./main-ZNGSRLVT.js";var l=()=>[];var w=class d{static{this.ɵfac=function(m){return new(m||d)}}static{this.ɵcmp=A({type:d,selectors:[[`app-navs`]],decls:682,vars:124,consts:[[`xs`,`12`],[`href`,`components/nav`,`title`,`Nav`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/nav#base-nav`],[`cNavLink`,``,3,`active`,`routerLink`],[`cNavLink`,``,3,`routerLink`],[`cNavLink`,``,3,`disabled`,`routerLink`],[1,`text-body-secondary`,`small`,`mt-3`],[`role`,`navigation`],[`href`,`https://coreui.io/docs/layout/grid/#horizontal-alignment`],[`href`,`components/nav#horizontal-alignment`],[1,`justify-content-center`],[1,`justify-content-end`],[`href`,`components/nav#vertical`],[1,`flex-column`],[`href`,`components/nav#tabs`],[`variant`,`tabs`],[`href`,`components/nav#pills`],[`variant`,`pills`],[`href`,`components/nav#Underline`],[`variant`,`underline`],[`href`,`components/nav#fill-and-justify`],[`layout`,`fill`,`variant`,`pills`],[`layout`,`justified`,`variant`,`pills`],[`href`,`https://coreui.io/docs/utilities/flex`],[`href`,`components/nav#working-with-flex-utilities`],[`role`,`navigation`,`variant`,`pills`,1,`flex-column`,`flex-sm-row`],[`href`,`components/nav#tabs-with-dropdowns`],[`variant`,`nav-item`],[`cDropdownToggle`,``,`href`,``,`cNavLink`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`href`,`components/nav#pills-with-dropdowns`],[`cNavLink`,``,3,`active`],[`cDropdownToggle`,``,`href`,``],[`cNavLink`,``],[`cNavLink`,``,3,`disabled`]],template:function(m,N){m&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Navs`),B(),Ce(12,` `),P(13,`small`),Ce(14,`Base navs`),B(),Ce(15,`
      `),B(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          The base `),P(21,`code`),Ce(22,`c-nav`),B(),Ce(23,` component is built with flexbox and provide a strong
          foundation for building all types of navigation components. It includes some style
          overrides (for working with lists), some link padding for larger hit areas, and basic
          [disabled]="true" styling.
        `),B(),Ce(24,`
        `),P(25,`app-docs-example`,4),Ce(26,`
          `),P(27,`c-nav`),Ce(28,`
            `),P(29,`c-nav-item`),Ce(30,`
              `),P(31,`a`,5),Ce(32,`
                Active
              `),B(),Ce(33,`
            `),B(),Ce(34,`
            `),P(35,`c-nav-item`),Ce(36,`
              `),P(37,`a`,6),Ce(38,`Link`),B(),Ce(39,`
            `),B(),Ce(40,`
            `),P(41,`c-nav-item`),Ce(42,`
              `),P(43,`a`,6),Ce(44,`Link`),B(),Ce(45,`
            `),B(),Ce(46,`
            `),P(47,`c-nav-item`),Ce(48,`
              `),P(49,`a`,7),Ce(50,`
                Disabled
              `),B(),Ce(51,`
            `),B(),Ce(52,`
          `),B(),Ce(53,`
        `),B(),Ce(54,`
        `),P(55,`p`,8),Ce(56,`
          Classes are used throughout, so your markup can be super flexible. Use
          `),P(57,`code`),Ce(58,`c-nav-item`),B(),Ce(59,` like above, or roll your own with a `),P(60,`code`),Ce(61,`<c-nav>`),B(),Ce(62,` element. Because
          the `),P(63,`code`),Ce(64,`.nav`),B(),Ce(65,` uses `),P(66,`code`),Ce(67,`display: flex`),B(),Ce(68,`, the `),P(69,`code`),Ce(70,`cNavLink`),B(),Ce(71,` behaves the same as `),P(72,`code`),Ce(73,`c-nav-item`),B(),Ce(74,`
          would, but
          without the extra markup.
        `),B(),Ce(75,`
        `),P(76,`app-docs-example`,4),Ce(77,`
          `),P(78,`c-nav`,9),Ce(79,`
            `),P(80,`a`,5),Ce(81,`
              Active
            `),B(),Ce(82,`
            `),P(83,`a`,6),Ce(84,`Link`),B(),Ce(85,`
            `),P(86,`a`,6),Ce(87,`Link`),B(),Ce(88,`
            `),P(89,`a`,7),Ce(90,`
              Disabled
            `),B(),Ce(91,`
          `),B(),Ce(92,`
        `),B(),Ce(93,`
      `),B(),Ce(94,`
    `),B(),Ce(95,`
  `),B(),Ce(96,`
  `),P(97,`c-col`,0),Ce(98,`
    `),P(99,`c-card`,2),Ce(100,`
      `),P(101,`c-card-header`),Ce(102,`
        `),P(103,`strong`),Ce(104,`Angular Navs`),B(),Ce(105,` `),P(106,`small`),Ce(107,`Horizontal alignment`),B(),Ce(108,`
      `),B(),Ce(109,`
      `),P(110,`c-card-body`),Ce(111,`
        `),P(112,`p`,3),Ce(113,`
          Change the horizontal alignment of your nav with
          `),P(114,`a`,10),Ce(115,`
            flexbox utilities
          `),B(),Ce(116,`
          . By default, navs are left-aligned, but you can easily change them to center or right
          aligned.
        `),B(),Ce(117,`
        `),P(118,`p`,3),Ce(119,`
          Centered with `),P(120,`code`),Ce(121,`.justify-content-center`),B(),Ce(122,`:
        `),B(),Ce(123,`
        `),P(124,`app-docs-example`,11),Ce(125,`
          `),P(126,`c-nav`,12),Ce(127,`
            `),P(128,`c-nav-item`),Ce(129,`
              `),P(130,`a`,5),Ce(131,`
                Active
              `),B(),Ce(132,`
            `),B(),Ce(133,`
            `),P(134,`c-nav-item`),Ce(135,`
              `),P(136,`a`,6),Ce(137,`Link`),B(),Ce(138,`
            `),B(),Ce(139,`
            `),P(140,`c-nav-item`),Ce(141,`
              `),P(142,`a`,6),Ce(143,`Link`),B(),Ce(144,`
            `),B(),Ce(145,`
            `),P(146,`c-nav-item`),Ce(147,`
              `),P(148,`a`,7),Ce(149,`
                Disabled
              `),B(),Ce(150,`
            `),B(),Ce(151,`
          `),B(),Ce(152,`
        `),B(),Ce(153,`
        `),P(154,`p`,3),Ce(155,`
          Right-aligned with `),P(156,`code`),Ce(157,`.justify-content-end`),B(),Ce(158,`:
        `),B(),Ce(159,`
        `),P(160,`app-docs-example`,4),Ce(161,`
          `),P(162,`c-nav`,13),Ce(163,`
            `),P(164,`c-nav-item`),Ce(165,`
              `),P(166,`a`,5),Ce(167,`
                Active
              `),B(),Ce(168,`
            `),B(),Ce(169,`
            `),P(170,`c-nav-item`),Ce(171,`
              `),P(172,`a`,6),Ce(173,`Link`),B(),Ce(174,`
            `),B(),Ce(175,`
            `),P(176,`c-nav-item`),Ce(177,`
              `),P(178,`a`,6),Ce(179,`Link`),B(),Ce(180,`
            `),B(),Ce(181,`
            `),P(182,`c-nav-item`),Ce(183,`
              `),P(184,`a`,7),Ce(185,`
                Disabled
              `),B(),Ce(186,`
            `),B(),Ce(187,`
          `),B(),Ce(188,`
        `),B(),Ce(189,`
      `),B(),Ce(190,`
    `),B(),Ce(191,`
  `),B(),Ce(192,`
  `),P(193,`c-col`,0),Ce(194,`
    `),P(195,`c-card`,2),Ce(196,`
      `),P(197,`c-card-header`),Ce(198,`
        `),P(199,`strong`),Ce(200,`Angular Navs`),B(),Ce(201,` `),P(202,`small`),Ce(203,`Vertical`),B(),Ce(204,`
      `),B(),Ce(205,`
      `),P(206,`c-card-body`),Ce(207,`
        `),P(208,`p`,3),Ce(209,`
          Stack your navigation by changing the flex item direction with the
          `),P(210,`code`),Ce(211,`.flex-column`),B(),Ce(212,` utility. Need to stack them on some viewports but not
          others? Use the responsive versions (e.g., `),P(213,`code`),Ce(214,`.flex-sm-column`),B(),Ce(215,`).
        `),B(),Ce(216,`
        `),P(217,`app-docs-example`,14),Ce(218,`
          `),P(219,`c-nav`,15),Ce(220,`
            `),P(221,`c-nav-item`),Ce(222,`
              `),P(223,`a`,5),Ce(224,`
                Active
              `),B(),Ce(225,`
            `),B(),Ce(226,`
            `),P(227,`c-nav-item`),Ce(228,`
              `),P(229,`a`,6),Ce(230,`Link`),B(),Ce(231,`
            `),B(),Ce(232,`
            `),P(233,`c-nav-item`),Ce(234,`
              `),P(235,`a`,6),Ce(236,`Link`),B(),Ce(237,`
            `),B(),Ce(238,`
            `),P(239,`c-nav-item`),Ce(240,`
              `),P(241,`a`,7),Ce(242,`
                Disabled
              `),B(),Ce(243,`
            `),B(),Ce(244,`
          `),B(),Ce(245,`
        `),B(),Ce(246,`
      `),B(),Ce(247,`
    `),B(),Ce(248,`
  `),B(),Ce(249,`
  `),P(250,`c-col`,0),Ce(251,`
    `),P(252,`c-card`,2),Ce(253,`
      `),P(254,`c-card-header`),Ce(255,`
        `),P(256,`strong`),Ce(257,`Angular Navs`),B(),Ce(258,` `),P(259,`small`),Ce(260,`Tabs`),B(),Ce(261,`
      `),B(),Ce(262,`
      `),P(263,`c-card-body`),Ce(264,`
        `),P(265,`p`,3),Ce(266,`
          Take the basic nav from above and add the `),P(267,`code`),Ce(268,`variant="tabs"`),B(),Ce(269,` class
          to generate a tabbed interface
        `),B(),Ce(270,`
        `),P(271,`app-docs-example`,16),Ce(272,`
          `),P(273,`c-nav`,17),Ce(274,`
            `),P(275,`c-nav-item`),Ce(276,`
              `),P(277,`a`,5),Ce(278,`
                Active
              `),B(),Ce(279,`
            `),B(),Ce(280,`
            `),P(281,`c-nav-item`),Ce(282,`
              `),P(283,`a`,6),Ce(284,`Link`),B(),Ce(285,`
            `),B(),Ce(286,`
            `),P(287,`c-nav-item`),Ce(288,`
              `),P(289,`a`,6),Ce(290,`Link`),B(),Ce(291,`
            `),B(),Ce(292,`
            `),P(293,`c-nav-item`),Ce(294,`
              `),P(295,`a`,7),Ce(296,`
                Disabled
              `),B(),Ce(297,`
            `),B(),Ce(298,`
          `),B(),Ce(299,`
        `),B(),Ce(300,`
      `),B(),Ce(301,`
    `),B(),Ce(302,`
  `),B(),Ce(303,`
  `),P(304,`c-col`,0),Ce(305,`
    `),P(306,`c-card`,2),Ce(307,`
      `),P(308,`c-card-header`),Ce(309,`
        `),P(310,`strong`),Ce(311,`Angular Navs`),B(),Ce(312,` `),P(313,`small`),Ce(314,`Pills`),B(),Ce(315,`
      `),B(),Ce(316,`
      `),P(317,`c-card-body`),Ce(318,`
        `),P(319,`p`,3),Ce(320,`
          Take that same HTML, but use `),P(321,`code`),Ce(322,`variant="pills"`),B(),Ce(323,` instead:
        `),B(),Ce(324,`
        `),P(325,`app-docs-example`,18),Ce(326,`
          `),P(327,`c-nav`,19),Ce(328,`
            `),P(329,`c-nav-item`),Ce(330,`
              `),P(331,`a`,5),Ce(332,`
                Active
              `),B(),Ce(333,`
            `),B(),Ce(334,`
            `),P(335,`c-nav-item`),Ce(336,`
              `),P(337,`a`,6),Ce(338,`Link`),B(),Ce(339,`
            `),B(),Ce(340,`
            `),P(341,`c-nav-item`),Ce(342,`
              `),P(343,`a`,6),Ce(344,`Link`),B(),Ce(345,`
            `),B(),Ce(346,`
            `),P(347,`c-nav-item`),Ce(348,`
              `),P(349,`a`,7),Ce(350,`
                Disabled
              `),B(),Ce(351,`
            `),B(),Ce(352,`
          `),B(),Ce(353,`
        `),B(),Ce(354,`
      `),B(),Ce(355,`
    `),B(),Ce(356,`
  `),B(),Ce(357,`
  `),P(358,`c-col`,0),Ce(359,`
    `),P(360,`c-card`,2),Ce(361,`
      `),P(362,`c-card-header`),Ce(363,`
        `),P(364,`strong`),Ce(365,`Angular Navs`),B(),Ce(366,` `),P(367,`small`),Ce(368,`Underline`),B(),Ce(369,`
      `),B(),Ce(370,`
      `),P(371,`c-card-body`),Ce(372,`
        `),P(373,`p`,3),Ce(374,`
          Take that same HTML, but use `),P(375,`code`),Ce(376,`variant="Underline"`),B(),Ce(377,` instead:
        `),B(),Ce(378,`
        `),P(379,`app-docs-example`,20),Ce(380,`
          `),P(381,`c-nav`,21),Ce(382,`
            `),P(383,`c-nav-item`),Ce(384,`
              `),P(385,`a`,5),Ce(386,`
                Active
              `),B(),Ce(387,`
            `),B(),Ce(388,`
            `),P(389,`c-nav-item`),Ce(390,`
              `),P(391,`a`,6),Ce(392,`Link`),B(),Ce(393,`
            `),B(),Ce(394,`
            `),P(395,`c-nav-item`),Ce(396,`
              `),P(397,`a`,6),Ce(398,`Link`),B(),Ce(399,`
            `),B(),Ce(400,`
            `),P(401,`c-nav-item`),Ce(402,`
              `),P(403,`a`,7),Ce(404,`
                Disabled
              `),B(),Ce(405,`
            `),B(),Ce(406,`
          `),B(),Ce(407,`
        `),B(),Ce(408,`
      `),B(),Ce(409,`
    `),B(),Ce(410,`
  `),B(),Ce(411,`
  `),P(412,`c-col`,0),Ce(413,`
    `),P(414,`c-card`,2),Ce(415,`
      `),P(416,`c-card-header`),Ce(417,`
        `),P(418,`strong`),Ce(419,`Angular Navs`),B(),Ce(420,` `),P(421,`small`),Ce(422,`Fill and justify`),B(),Ce(423,`
      `),B(),Ce(424,`
      `),P(425,`c-card-body`),Ce(426,`
        `),P(427,`p`,3),Ce(428,`
          Force your `),P(429,`code`),Ce(430,`.nav`),B(),Ce(431,`'s contents to extend the full available width one of
          two modifier classes. To proportionately fill all available space with your
          `),P(432,`code`),Ce(433,`.nav-item`),B(),Ce(434,`s, use `),P(435,`code`),Ce(436,`layout="fill"`),B(),Ce(437,`. Notice that all
          horizontal space is occupied, but not every nav item has the same width.
        `),B(),Ce(438,`
        `),P(439,`app-docs-example`,22),Ce(440,`
          `),P(441,`c-nav`,23),Ce(442,`
            `),P(443,`c-nav-item`),Ce(444,`
              `),P(445,`a`,5),Ce(446,`
                Active
              `),B(),Ce(447,`
            `),B(),Ce(448,`
            `),P(449,`c-nav-item`),Ce(450,`
              `),P(451,`a`,6),Ce(452,`Link`),B(),Ce(453,`
            `),B(),Ce(454,`
            `),P(455,`c-nav-item`),Ce(456,`
              `),P(457,`a`,6),Ce(458,`Link`),B(),Ce(459,`
            `),B(),Ce(460,`
            `),P(461,`c-nav-item`),Ce(462,`
              `),P(463,`a`,7),Ce(464,`
                Disabled
              `),B(),Ce(465,`
            `),B(),Ce(466,`
          `),B(),Ce(467,`
        `),B(),Ce(468,`
        `),P(469,`p`,3),Ce(470,`
          For equal-width elements, use `),P(471,`code`),Ce(472,`layout="justified"`),B(),Ce(473,`. All horizontal
          space will be occupied by nav links, but unlike the .nav-fill above, every nav item
          will be the same width.
        `),B(),Ce(474,`
        `),P(475,`app-docs-example`,22),Ce(476,`
          `),P(477,`c-nav`,24),Ce(478,`
            `),P(479,`c-nav-item`),Ce(480,`
              `),P(481,`a`,5),Ce(482,`
                Active
              `),B(),Ce(483,`
            `),B(),Ce(484,`
            `),P(485,`c-nav-item`),Ce(486,`
              `),P(487,`a`,6),Ce(488,`Link`),B(),Ce(489,`
            `),B(),Ce(490,`
            `),P(491,`c-nav-item`),Ce(492,`
              `),P(493,`a`,6),Ce(494,`Link`),B(),Ce(495,`
            `),B(),Ce(496,`
            `),P(497,`c-nav-item`),Ce(498,`
              `),P(499,`a`,7),Ce(500,`
                Disabled
              `),B(),Ce(501,`
            `),B(),Ce(502,`
          `),B(),Ce(503,`
        `),B(),Ce(504,`
      `),B(),Ce(505,`
    `),B(),Ce(506,`
  `),B(),Ce(507,`
  `),P(508,`c-col`,0),Ce(509,`
    `),P(510,`c-card`,2),Ce(511,`
      `),P(512,`c-card-header`),Ce(513,`
        `),P(514,`strong`),Ce(515,`Angular Navs`),B(),Ce(516,` `),P(517,`small`),Ce(518,`Working with flex utilities`),B(),Ce(519,`
      `),B(),Ce(520,`
      `),P(521,`c-card-body`),Ce(522,`
        `),P(523,`p`,3),Ce(524,`
          If you need responsive nav variations, consider using a series of
          `),P(525,`a`,25),Ce(526,`flexbox utilities`),B(),Ce(527,`. While more
          verbose, these utilities offer greater customization across responsive breakpoints. In
          the example below, our nav will be stacked on the lowest breakpoint, then adapt to a
          horizontal layout that fills the available width starting from the small breakpoint.
        `),B(),Ce(528,`
        `),P(529,`app-docs-example`,26),Ce(530,`
          `),P(531,`c-nav`,27),Ce(532,`
            `),P(533,`a`,5),Ce(534,`
              Active
            `),B(),Ce(535,`
            `),P(536,`a`,6),Ce(537,`Link`),B(),Ce(538,`
            `),P(539,`a`,6),Ce(540,`Link`),B(),Ce(541,`
            `),P(542,`a`,7),Ce(543,`
              Disabled
            `),B(),Ce(544,`
          `),B(),Ce(545,`
        `),B(),Ce(546,`
      `),B(),Ce(547,`
    `),B(),Ce(548,`
  `),B(),Ce(549,`
  `),P(550,`c-col`,0),Ce(551,`
    `),P(552,`c-card`,2),Ce(553,`
      `),P(554,`c-card-header`),Ce(555,`
        `),P(556,`strong`),Ce(557,`Angular Navs`),B(),Ce(558,` `),P(559,`small`),Ce(560,`Tabs with dropdowns`),B(),Ce(561,`
      `),B(),Ce(562,`
      `),P(563,`c-card-body`),Ce(564,`
        `),P(565,`app-docs-example`,28),Ce(566,`
          `),P(567,`c-nav`,17),Ce(568,`
            `),P(569,`c-nav-item`),Ce(570,`
              `),P(571,`button`,5),Ce(572,`
                Active
              `),B(),Ce(573,`
            `),B(),Ce(574,`
            `),P(575,`c-dropdown`,29),Ce(576,`
              `),P(577,`button`,30),Ce(578,`
                Dropdown button
              `),B(),Ce(579,`
              `),P(580,`ul`,31),Ce(581,`
                `),P(582,`li`),Ce(583,`
                  `),P(584,`button`,32),Ce(585,`Action`),B(),Ce(586,`
                `),B(),Ce(587,`
                `),P(588,`li`),Ce(589,`
                  `),P(590,`button`,32),Ce(591,`Another action`),B(),Ce(592,`
                `),B(),Ce(593,`
                `),P(594,`li`),Ce(595,`
                  `),P(596,`button`,32),Ce(597,`Something else here`),B(),Ce(598,`
                `),B(),Ce(599,`
              `),B(),Ce(600,`
            `),B(),Ce(601,`
            `),P(602,`c-nav-item`),Ce(603,`
              `),P(604,`button`,6),Ce(605,`Link`),B(),Ce(606,`
            `),B(),Ce(607,`
            `),P(608,`c-nav-item`),Ce(609,`
              `),P(610,`button`,7),Ce(611,`
                Disabled
              `),B(),Ce(612,`
            `),B(),Ce(613,`
          `),B(),Ce(614,`
        `),B(),Ce(615,`
      `),B(),Ce(616,`
    `),B(),Ce(617,`
  `),B(),Ce(618,`
  `),P(619,`c-col`,0),Ce(620,`
    `),P(621,`c-card`,2),Ce(622,`
      `),P(623,`c-card-header`),Ce(624,`
        `),P(625,`strong`),Ce(626,`Angular Navs`),B(),Ce(627,` `),P(628,`small`),Ce(629,`Pills with dropdowns`),B(),Ce(630,`
      `),B(),Ce(631,`
      `),P(632,`c-card-body`),Ce(633,`
        `),P(634,`app-docs-example`,33),Ce(635,`
          `),P(636,`c-nav`,19),Ce(637,`
            `),P(638,`c-nav-item`),Ce(639,`
              `),P(640,`a`,34),Ce(641,`
                Active
              `),B(),Ce(642,`
            `),B(),Ce(643,`
            `),P(644,`c-dropdown`,29),Ce(645,`
              `),P(646,`a`,35),Ce(647,`
                Dropdown button
              `),B(),Ce(648,`
              `),P(649,`ul`,31),Ce(650,`
                `),P(651,`li`)(652,`a`,32),Ce(653,`Action`),B()(),Ce(654,`
                `),P(655,`li`)(656,`a`,32),Ce(657,`Another action`),B()(),Ce(658,`
                `),P(659,`li`)(660,`a`,32),Ce(661,`Something else here`),B()(),Ce(662,`
              `),B(),Ce(663,`
            `),B(),Ce(664,`
            `),P(665,`c-nav-item`),Ce(666,`
              `),P(667,`a`,36),Ce(668,`Link`),B(),Ce(669,`
            `),B(),Ce(670,`
            `),P(671,`c-nav-item`),Ce(672,`
              `),P(673,`a`,37),Ce(674,`
                Disabled
              `),B(),Ce(675,`
            `),B(),Ce(676,`
          `),B(),Ce(677,`
        `),B(),Ce(678,`
      `),B(),Ce(679,`
    `),B(),Ce(680,`
  `),B(),Ce(681,`
`),B()),m&2&&(w$1(31),$(`active`,!0)(`routerLink`,vn(75,l)),w$1(6),$(`routerLink`,vn(76,l)),w$1(6),$(`routerLink`,vn(77,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(78,l)),w$1(31),$(`active`,!0)(`routerLink`,vn(79,l)),w$1(3),$(`routerLink`,vn(80,l)),w$1(3),$(`routerLink`,vn(81,l)),w$1(3),$(`disabled`,!0)(`routerLink`,vn(82,l)),w$1(41),$(`active`,!0)(`routerLink`,vn(83,l)),w$1(6),$(`routerLink`,vn(84,l)),w$1(6),$(`routerLink`,vn(85,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(86,l)),w$1(18),$(`active`,!0)(`routerLink`,vn(87,l)),w$1(6),$(`routerLink`,vn(88,l)),w$1(6),$(`routerLink`,vn(89,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(90,l)),w$1(39),$(`active`,!0)(`routerLink`,vn(91,l)),w$1(6),$(`routerLink`,vn(92,l)),w$1(6),$(`routerLink`,vn(93,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(94,l)),w$1(36),$(`active`,!0)(`routerLink`,vn(95,l)),w$1(6),$(`routerLink`,vn(96,l)),w$1(6),$(`routerLink`,vn(97,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(98,l)),w$1(36),$(`active`,!0)(`routerLink`,vn(99,l)),w$1(6),$(`routerLink`,vn(100,l)),w$1(6),$(`routerLink`,vn(101,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(102,l)),w$1(36),$(`active`,!0),w$1(18),$(`disabled`,!0),w$1(42),$(`active`,!0)(`routerLink`,vn(103,l)),w$1(6),$(`routerLink`,vn(104,l)),w$1(6),$(`routerLink`,vn(105,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(106,l)),w$1(18),$(`active`,!0)(`routerLink`,vn(107,l)),w$1(6),$(`routerLink`,vn(108,l)),w$1(6),$(`routerLink`,vn(109,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(110,l)),w$1(34),$(`active`,!0)(`routerLink`,vn(111,l)),w$1(3),$(`routerLink`,vn(112,l)),w$1(3),$(`routerLink`,vn(113,l)),w$1(3),$(`disabled`,!0)(`routerLink`,vn(114,l)),w$1(29),$(`active`,!0)(`routerLink`,vn(115,l)),w$1(13),$(`routerLink`,vn(116,l)),w$1(6),$(`routerLink`,vn(117,l)),w$1(6),$(`routerLink`,vn(118,l)),w$1(8),$(`routerLink`,vn(119,l)),w$1(6),$(`disabled`,!0)(`routerLink`,vn(120,l)),w$1(30),$(`active`,!0),w$1(12),$(`routerLink`,vn(121,l)),w$1(4),$(`routerLink`,vn(122,l)),w$1(4),$(`routerLink`,vn(123,l)),w$1(13),$(`disabled`,!0))},dependencies:[Ele,kU,Za,pU,Xa,E,Fle,kle,PU,ui,Mx,cx,Op,ux,c],encapsulation:2})}};export{w as NavsComponent};