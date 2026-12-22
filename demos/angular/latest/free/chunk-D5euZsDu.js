import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{$t as S,Et as Nx,Mt as Oe,Tr as gx,Yi as vn,Zt as Rp,_ as DU,at as Kle,bi as qU,ct as L,gr as fi,hn as Wle,i as A,ii as mx,k as F,kn as Za,ln as UU,pa as ye,pn as Vle,t as $,vn as Xa}from"./main-LBLQAUVY.js";var l=()=>[];var w=class d{static{this.ɵfac=function(m){return new(m||d)}}static{this.ɵcmp=A({type:d,selectors:[[`app-navs`]],decls:682,vars:124,consts:[[`xs`,`12`],[`href`,`components/nav`,`title`,`Nav`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/nav#base-nav`],[`cNavLink`,``,3,`active`,`routerLink`],[`cNavLink`,``,3,`routerLink`],[`cNavLink`,``,3,`disabled`,`routerLink`],[1,`text-body-secondary`,`small`,`mt-3`],[`role`,`navigation`],[`href`,`https://coreui.io/docs/layout/grid/#horizontal-alignment`],[`href`,`components/nav#horizontal-alignment`],[1,`justify-content-center`],[1,`justify-content-end`],[`href`,`components/nav#vertical`],[1,`flex-column`],[`href`,`components/nav#tabs`],[`variant`,`tabs`],[`href`,`components/nav#pills`],[`variant`,`pills`],[`href`,`components/nav#Underline`],[`variant`,`underline`],[`href`,`components/nav#fill-and-justify`],[`layout`,`fill`,`variant`,`pills`],[`layout`,`justified`,`variant`,`pills`],[`href`,`https://coreui.io/docs/utilities/flex`],[`href`,`components/nav#working-with-flex-utilities`],[`role`,`navigation`,`variant`,`pills`,1,`flex-column`,`flex-sm-row`],[`href`,`components/nav#tabs-with-dropdowns`],[`variant`,`nav-item`],[`cDropdownToggle`,``,`href`,``,`cNavLink`,``],[`cDropdownMenu`,``],[`cDropdownItem`,``,3,`routerLink`],[`href`,`components/nav#pills-with-dropdowns`],[`cNavLink`,``,3,`active`],[`cDropdownToggle`,``,`href`,``],[`cNavLink`,``],[`cNavLink`,``,3,`disabled`]],template:function(m,N){m&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular Navs`),L(),ye(12,` `),F(13,`small`),ye(14,`Base navs`),L(),ye(15,`
      `),L(),ye(16,`
      `),F(17,`c-card-body`),ye(18,`
        `),F(19,`p`,3),ye(20,`
          The base `),F(21,`code`),ye(22,`c-nav`),L(),ye(23,` component is built with flexbox and provide a strong
          foundation for building all types of navigation components. It includes some style
          overrides (for working with lists), some link padding for larger hit areas, and basic
          [disabled]="true" styling.
        `),L(),ye(24,`
        `),F(25,`app-docs-example`,4),ye(26,`
          `),F(27,`c-nav`),ye(28,`
            `),F(29,`c-nav-item`),ye(30,`
              `),F(31,`a`,5),ye(32,`
                Active
              `),L(),ye(33,`
            `),L(),ye(34,`
            `),F(35,`c-nav-item`),ye(36,`
              `),F(37,`a`,6),ye(38,`Link`),L(),ye(39,`
            `),L(),ye(40,`
            `),F(41,`c-nav-item`),ye(42,`
              `),F(43,`a`,6),ye(44,`Link`),L(),ye(45,`
            `),L(),ye(46,`
            `),F(47,`c-nav-item`),ye(48,`
              `),F(49,`a`,7),ye(50,`
                Disabled
              `),L(),ye(51,`
            `),L(),ye(52,`
          `),L(),ye(53,`
        `),L(),ye(54,`
        `),F(55,`p`,8),ye(56,`
          Classes are used throughout, so your markup can be super flexible. Use
          `),F(57,`code`),ye(58,`c-nav-item`),L(),ye(59,` like above, or roll your own with a `),F(60,`code`),ye(61,`<c-nav>`),L(),ye(62,` element. Because
          the `),F(63,`code`),ye(64,`.nav`),L(),ye(65,` uses `),F(66,`code`),ye(67,`display: flex`),L(),ye(68,`, the `),F(69,`code`),ye(70,`cNavLink`),L(),ye(71,` behaves the same as `),F(72,`code`),ye(73,`c-nav-item`),L(),ye(74,`
          would, but
          without the extra markup.
        `),L(),ye(75,`
        `),F(76,`app-docs-example`,4),ye(77,`
          `),F(78,`c-nav`,9),ye(79,`
            `),F(80,`a`,5),ye(81,`
              Active
            `),L(),ye(82,`
            `),F(83,`a`,6),ye(84,`Link`),L(),ye(85,`
            `),F(86,`a`,6),ye(87,`Link`),L(),ye(88,`
            `),F(89,`a`,7),ye(90,`
              Disabled
            `),L(),ye(91,`
          `),L(),ye(92,`
        `),L(),ye(93,`
      `),L(),ye(94,`
    `),L(),ye(95,`
  `),L(),ye(96,`
  `),F(97,`c-col`,0),ye(98,`
    `),F(99,`c-card`,2),ye(100,`
      `),F(101,`c-card-header`),ye(102,`
        `),F(103,`strong`),ye(104,`Angular Navs`),L(),ye(105,` `),F(106,`small`),ye(107,`Horizontal alignment`),L(),ye(108,`
      `),L(),ye(109,`
      `),F(110,`c-card-body`),ye(111,`
        `),F(112,`p`,3),ye(113,`
          Change the horizontal alignment of your nav with
          `),F(114,`a`,10),ye(115,`
            flexbox utilities
          `),L(),ye(116,`
          . By default, navs are left-aligned, but you can easily change them to center or right
          aligned.
        `),L(),ye(117,`
        `),F(118,`p`,3),ye(119,`
          Centered with `),F(120,`code`),ye(121,`.justify-content-center`),L(),ye(122,`:
        `),L(),ye(123,`
        `),F(124,`app-docs-example`,11),ye(125,`
          `),F(126,`c-nav`,12),ye(127,`
            `),F(128,`c-nav-item`),ye(129,`
              `),F(130,`a`,5),ye(131,`
                Active
              `),L(),ye(132,`
            `),L(),ye(133,`
            `),F(134,`c-nav-item`),ye(135,`
              `),F(136,`a`,6),ye(137,`Link`),L(),ye(138,`
            `),L(),ye(139,`
            `),F(140,`c-nav-item`),ye(141,`
              `),F(142,`a`,6),ye(143,`Link`),L(),ye(144,`
            `),L(),ye(145,`
            `),F(146,`c-nav-item`),ye(147,`
              `),F(148,`a`,7),ye(149,`
                Disabled
              `),L(),ye(150,`
            `),L(),ye(151,`
          `),L(),ye(152,`
        `),L(),ye(153,`
        `),F(154,`p`,3),ye(155,`
          Right-aligned with `),F(156,`code`),ye(157,`.justify-content-end`),L(),ye(158,`:
        `),L(),ye(159,`
        `),F(160,`app-docs-example`,4),ye(161,`
          `),F(162,`c-nav`,13),ye(163,`
            `),F(164,`c-nav-item`),ye(165,`
              `),F(166,`a`,5),ye(167,`
                Active
              `),L(),ye(168,`
            `),L(),ye(169,`
            `),F(170,`c-nav-item`),ye(171,`
              `),F(172,`a`,6),ye(173,`Link`),L(),ye(174,`
            `),L(),ye(175,`
            `),F(176,`c-nav-item`),ye(177,`
              `),F(178,`a`,6),ye(179,`Link`),L(),ye(180,`
            `),L(),ye(181,`
            `),F(182,`c-nav-item`),ye(183,`
              `),F(184,`a`,7),ye(185,`
                Disabled
              `),L(),ye(186,`
            `),L(),ye(187,`
          `),L(),ye(188,`
        `),L(),ye(189,`
      `),L(),ye(190,`
    `),L(),ye(191,`
  `),L(),ye(192,`
  `),F(193,`c-col`,0),ye(194,`
    `),F(195,`c-card`,2),ye(196,`
      `),F(197,`c-card-header`),ye(198,`
        `),F(199,`strong`),ye(200,`Angular Navs`),L(),ye(201,` `),F(202,`small`),ye(203,`Vertical`),L(),ye(204,`
      `),L(),ye(205,`
      `),F(206,`c-card-body`),ye(207,`
        `),F(208,`p`,3),ye(209,`
          Stack your navigation by changing the flex item direction with the
          `),F(210,`code`),ye(211,`.flex-column`),L(),ye(212,` utility. Need to stack them on some viewports but not
          others? Use the responsive versions (e.g., `),F(213,`code`),ye(214,`.flex-sm-column`),L(),ye(215,`).
        `),L(),ye(216,`
        `),F(217,`app-docs-example`,14),ye(218,`
          `),F(219,`c-nav`,15),ye(220,`
            `),F(221,`c-nav-item`),ye(222,`
              `),F(223,`a`,5),ye(224,`
                Active
              `),L(),ye(225,`
            `),L(),ye(226,`
            `),F(227,`c-nav-item`),ye(228,`
              `),F(229,`a`,6),ye(230,`Link`),L(),ye(231,`
            `),L(),ye(232,`
            `),F(233,`c-nav-item`),ye(234,`
              `),F(235,`a`,6),ye(236,`Link`),L(),ye(237,`
            `),L(),ye(238,`
            `),F(239,`c-nav-item`),ye(240,`
              `),F(241,`a`,7),ye(242,`
                Disabled
              `),L(),ye(243,`
            `),L(),ye(244,`
          `),L(),ye(245,`
        `),L(),ye(246,`
      `),L(),ye(247,`
    `),L(),ye(248,`
  `),L(),ye(249,`
  `),F(250,`c-col`,0),ye(251,`
    `),F(252,`c-card`,2),ye(253,`
      `),F(254,`c-card-header`),ye(255,`
        `),F(256,`strong`),ye(257,`Angular Navs`),L(),ye(258,` `),F(259,`small`),ye(260,`Tabs`),L(),ye(261,`
      `),L(),ye(262,`
      `),F(263,`c-card-body`),ye(264,`
        `),F(265,`p`,3),ye(266,`
          Take the basic nav from above and add the `),F(267,`code`),ye(268,`variant="tabs"`),L(),ye(269,` class
          to generate a tabbed interface
        `),L(),ye(270,`
        `),F(271,`app-docs-example`,16),ye(272,`
          `),F(273,`c-nav`,17),ye(274,`
            `),F(275,`c-nav-item`),ye(276,`
              `),F(277,`a`,5),ye(278,`
                Active
              `),L(),ye(279,`
            `),L(),ye(280,`
            `),F(281,`c-nav-item`),ye(282,`
              `),F(283,`a`,6),ye(284,`Link`),L(),ye(285,`
            `),L(),ye(286,`
            `),F(287,`c-nav-item`),ye(288,`
              `),F(289,`a`,6),ye(290,`Link`),L(),ye(291,`
            `),L(),ye(292,`
            `),F(293,`c-nav-item`),ye(294,`
              `),F(295,`a`,7),ye(296,`
                Disabled
              `),L(),ye(297,`
            `),L(),ye(298,`
          `),L(),ye(299,`
        `),L(),ye(300,`
      `),L(),ye(301,`
    `),L(),ye(302,`
  `),L(),ye(303,`
  `),F(304,`c-col`,0),ye(305,`
    `),F(306,`c-card`,2),ye(307,`
      `),F(308,`c-card-header`),ye(309,`
        `),F(310,`strong`),ye(311,`Angular Navs`),L(),ye(312,` `),F(313,`small`),ye(314,`Pills`),L(),ye(315,`
      `),L(),ye(316,`
      `),F(317,`c-card-body`),ye(318,`
        `),F(319,`p`,3),ye(320,`
          Take that same HTML, but use `),F(321,`code`),ye(322,`variant="pills"`),L(),ye(323,` instead:
        `),L(),ye(324,`
        `),F(325,`app-docs-example`,18),ye(326,`
          `),F(327,`c-nav`,19),ye(328,`
            `),F(329,`c-nav-item`),ye(330,`
              `),F(331,`a`,5),ye(332,`
                Active
              `),L(),ye(333,`
            `),L(),ye(334,`
            `),F(335,`c-nav-item`),ye(336,`
              `),F(337,`a`,6),ye(338,`Link`),L(),ye(339,`
            `),L(),ye(340,`
            `),F(341,`c-nav-item`),ye(342,`
              `),F(343,`a`,6),ye(344,`Link`),L(),ye(345,`
            `),L(),ye(346,`
            `),F(347,`c-nav-item`),ye(348,`
              `),F(349,`a`,7),ye(350,`
                Disabled
              `),L(),ye(351,`
            `),L(),ye(352,`
          `),L(),ye(353,`
        `),L(),ye(354,`
      `),L(),ye(355,`
    `),L(),ye(356,`
  `),L(),ye(357,`
  `),F(358,`c-col`,0),ye(359,`
    `),F(360,`c-card`,2),ye(361,`
      `),F(362,`c-card-header`),ye(363,`
        `),F(364,`strong`),ye(365,`Angular Navs`),L(),ye(366,` `),F(367,`small`),ye(368,`Underline`),L(),ye(369,`
      `),L(),ye(370,`
      `),F(371,`c-card-body`),ye(372,`
        `),F(373,`p`,3),ye(374,`
          Take that same HTML, but use `),F(375,`code`),ye(376,`variant="Underline"`),L(),ye(377,` instead:
        `),L(),ye(378,`
        `),F(379,`app-docs-example`,20),ye(380,`
          `),F(381,`c-nav`,21),ye(382,`
            `),F(383,`c-nav-item`),ye(384,`
              `),F(385,`a`,5),ye(386,`
                Active
              `),L(),ye(387,`
            `),L(),ye(388,`
            `),F(389,`c-nav-item`),ye(390,`
              `),F(391,`a`,6),ye(392,`Link`),L(),ye(393,`
            `),L(),ye(394,`
            `),F(395,`c-nav-item`),ye(396,`
              `),F(397,`a`,6),ye(398,`Link`),L(),ye(399,`
            `),L(),ye(400,`
            `),F(401,`c-nav-item`),ye(402,`
              `),F(403,`a`,7),ye(404,`
                Disabled
              `),L(),ye(405,`
            `),L(),ye(406,`
          `),L(),ye(407,`
        `),L(),ye(408,`
      `),L(),ye(409,`
    `),L(),ye(410,`
  `),L(),ye(411,`
  `),F(412,`c-col`,0),ye(413,`
    `),F(414,`c-card`,2),ye(415,`
      `),F(416,`c-card-header`),ye(417,`
        `),F(418,`strong`),ye(419,`Angular Navs`),L(),ye(420,` `),F(421,`small`),ye(422,`Fill and justify`),L(),ye(423,`
      `),L(),ye(424,`
      `),F(425,`c-card-body`),ye(426,`
        `),F(427,`p`,3),ye(428,`
          Force your `),F(429,`code`),ye(430,`.nav`),L(),ye(431,`'s contents to extend the full available width one of
          two modifier classes. To proportionately fill all available space with your
          `),F(432,`code`),ye(433,`.nav-item`),L(),ye(434,`s, use `),F(435,`code`),ye(436,`layout="fill"`),L(),ye(437,`. Notice that all
          horizontal space is occupied, but not every nav item has the same width.
        `),L(),ye(438,`
        `),F(439,`app-docs-example`,22),ye(440,`
          `),F(441,`c-nav`,23),ye(442,`
            `),F(443,`c-nav-item`),ye(444,`
              `),F(445,`a`,5),ye(446,`
                Active
              `),L(),ye(447,`
            `),L(),ye(448,`
            `),F(449,`c-nav-item`),ye(450,`
              `),F(451,`a`,6),ye(452,`Link`),L(),ye(453,`
            `),L(),ye(454,`
            `),F(455,`c-nav-item`),ye(456,`
              `),F(457,`a`,6),ye(458,`Link`),L(),ye(459,`
            `),L(),ye(460,`
            `),F(461,`c-nav-item`),ye(462,`
              `),F(463,`a`,7),ye(464,`
                Disabled
              `),L(),ye(465,`
            `),L(),ye(466,`
          `),L(),ye(467,`
        `),L(),ye(468,`
        `),F(469,`p`,3),ye(470,`
          For equal-width elements, use `),F(471,`code`),ye(472,`layout="justified"`),L(),ye(473,`. All horizontal
          space will be occupied by nav links, but unlike the .nav-fill above, every nav item
          will be the same width.
        `),L(),ye(474,`
        `),F(475,`app-docs-example`,22),ye(476,`
          `),F(477,`c-nav`,24),ye(478,`
            `),F(479,`c-nav-item`),ye(480,`
              `),F(481,`a`,5),ye(482,`
                Active
              `),L(),ye(483,`
            `),L(),ye(484,`
            `),F(485,`c-nav-item`),ye(486,`
              `),F(487,`a`,6),ye(488,`Link`),L(),ye(489,`
            `),L(),ye(490,`
            `),F(491,`c-nav-item`),ye(492,`
              `),F(493,`a`,6),ye(494,`Link`),L(),ye(495,`
            `),L(),ye(496,`
            `),F(497,`c-nav-item`),ye(498,`
              `),F(499,`a`,7),ye(500,`
                Disabled
              `),L(),ye(501,`
            `),L(),ye(502,`
          `),L(),ye(503,`
        `),L(),ye(504,`
      `),L(),ye(505,`
    `),L(),ye(506,`
  `),L(),ye(507,`
  `),F(508,`c-col`,0),ye(509,`
    `),F(510,`c-card`,2),ye(511,`
      `),F(512,`c-card-header`),ye(513,`
        `),F(514,`strong`),ye(515,`Angular Navs`),L(),ye(516,` `),F(517,`small`),ye(518,`Working with flex utilities`),L(),ye(519,`
      `),L(),ye(520,`
      `),F(521,`c-card-body`),ye(522,`
        `),F(523,`p`,3),ye(524,`
          If you need responsive nav variations, consider using a series of
          `),F(525,`a`,25),ye(526,`flexbox utilities`),L(),ye(527,`. While more
          verbose, these utilities offer greater customization across responsive breakpoints. In
          the example below, our nav will be stacked on the lowest breakpoint, then adapt to a
          horizontal layout that fills the available width starting from the small breakpoint.
        `),L(),ye(528,`
        `),F(529,`app-docs-example`,26),ye(530,`
          `),F(531,`c-nav`,27),ye(532,`
            `),F(533,`a`,5),ye(534,`
              Active
            `),L(),ye(535,`
            `),F(536,`a`,6),ye(537,`Link`),L(),ye(538,`
            `),F(539,`a`,6),ye(540,`Link`),L(),ye(541,`
            `),F(542,`a`,7),ye(543,`
              Disabled
            `),L(),ye(544,`
          `),L(),ye(545,`
        `),L(),ye(546,`
      `),L(),ye(547,`
    `),L(),ye(548,`
  `),L(),ye(549,`
  `),F(550,`c-col`,0),ye(551,`
    `),F(552,`c-card`,2),ye(553,`
      `),F(554,`c-card-header`),ye(555,`
        `),F(556,`strong`),ye(557,`Angular Navs`),L(),ye(558,` `),F(559,`small`),ye(560,`Tabs with dropdowns`),L(),ye(561,`
      `),L(),ye(562,`
      `),F(563,`c-card-body`),ye(564,`
        `),F(565,`app-docs-example`,28),ye(566,`
          `),F(567,`c-nav`,17),ye(568,`
            `),F(569,`c-nav-item`),ye(570,`
              `),F(571,`button`,5),ye(572,`
                Active
              `),L(),ye(573,`
            `),L(),ye(574,`
            `),F(575,`c-dropdown`,29),ye(576,`
              `),F(577,`button`,30),ye(578,`
                Dropdown button
              `),L(),ye(579,`
              `),F(580,`ul`,31),ye(581,`
                `),F(582,`li`),ye(583,`
                  `),F(584,`button`,32),ye(585,`Action`),L(),ye(586,`
                `),L(),ye(587,`
                `),F(588,`li`),ye(589,`
                  `),F(590,`button`,32),ye(591,`Another action`),L(),ye(592,`
                `),L(),ye(593,`
                `),F(594,`li`),ye(595,`
                  `),F(596,`button`,32),ye(597,`Something else here`),L(),ye(598,`
                `),L(),ye(599,`
              `),L(),ye(600,`
            `),L(),ye(601,`
            `),F(602,`c-nav-item`),ye(603,`
              `),F(604,`button`,6),ye(605,`Link`),L(),ye(606,`
            `),L(),ye(607,`
            `),F(608,`c-nav-item`),ye(609,`
              `),F(610,`button`,7),ye(611,`
                Disabled
              `),L(),ye(612,`
            `),L(),ye(613,`
          `),L(),ye(614,`
        `),L(),ye(615,`
      `),L(),ye(616,`
    `),L(),ye(617,`
  `),L(),ye(618,`
  `),F(619,`c-col`,0),ye(620,`
    `),F(621,`c-card`,2),ye(622,`
      `),F(623,`c-card-header`),ye(624,`
        `),F(625,`strong`),ye(626,`Angular Navs`),L(),ye(627,` `),F(628,`small`),ye(629,`Pills with dropdowns`),L(),ye(630,`
      `),L(),ye(631,`
      `),F(632,`c-card-body`),ye(633,`
        `),F(634,`app-docs-example`,33),ye(635,`
          `),F(636,`c-nav`,19),ye(637,`
            `),F(638,`c-nav-item`),ye(639,`
              `),F(640,`a`,34),ye(641,`
                Active
              `),L(),ye(642,`
            `),L(),ye(643,`
            `),F(644,`c-dropdown`,29),ye(645,`
              `),F(646,`a`,35),ye(647,`
                Dropdown button
              `),L(),ye(648,`
              `),F(649,`ul`,31),ye(650,`
                `),F(651,`li`)(652,`a`,32),ye(653,`Action`),L()(),ye(654,`
                `),F(655,`li`)(656,`a`,32),ye(657,`Another action`),L()(),ye(658,`
                `),F(659,`li`)(660,`a`,32),ye(661,`Something else here`),L()(),ye(662,`
              `),L(),ye(663,`
            `),L(),ye(664,`
            `),F(665,`c-nav-item`),ye(666,`
              `),F(667,`a`,36),ye(668,`Link`),L(),ye(669,`
            `),L(),ye(670,`
            `),F(671,`c-nav-item`),ye(672,`
              `),F(673,`a`,37),ye(674,`
                Disabled
              `),L(),ye(675,`
            `),L(),ye(676,`
          `),L(),ye(677,`
        `),L(),ye(678,`
      `),L(),ye(679,`
    `),L(),ye(680,`
  `),L(),ye(681,`
`),L()),m&2&&(S(31),$(`active`,!0)(`routerLink`,vn(75,l)),S(6),$(`routerLink`,vn(76,l)),S(6),$(`routerLink`,vn(77,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(78,l)),S(31),$(`active`,!0)(`routerLink`,vn(79,l)),S(3),$(`routerLink`,vn(80,l)),S(3),$(`routerLink`,vn(81,l)),S(3),$(`disabled`,!0)(`routerLink`,vn(82,l)),S(41),$(`active`,!0)(`routerLink`,vn(83,l)),S(6),$(`routerLink`,vn(84,l)),S(6),$(`routerLink`,vn(85,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(86,l)),S(18),$(`active`,!0)(`routerLink`,vn(87,l)),S(6),$(`routerLink`,vn(88,l)),S(6),$(`routerLink`,vn(89,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(90,l)),S(39),$(`active`,!0)(`routerLink`,vn(91,l)),S(6),$(`routerLink`,vn(92,l)),S(6),$(`routerLink`,vn(93,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(94,l)),S(36),$(`active`,!0)(`routerLink`,vn(95,l)),S(6),$(`routerLink`,vn(96,l)),S(6),$(`routerLink`,vn(97,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(98,l)),S(36),$(`active`,!0)(`routerLink`,vn(99,l)),S(6),$(`routerLink`,vn(100,l)),S(6),$(`routerLink`,vn(101,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(102,l)),S(36),$(`active`,!0),S(18),$(`disabled`,!0),S(42),$(`active`,!0)(`routerLink`,vn(103,l)),S(6),$(`routerLink`,vn(104,l)),S(6),$(`routerLink`,vn(105,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(106,l)),S(18),$(`active`,!0)(`routerLink`,vn(107,l)),S(6),$(`routerLink`,vn(108,l)),S(6),$(`routerLink`,vn(109,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(110,l)),S(34),$(`active`,!0)(`routerLink`,vn(111,l)),S(3),$(`routerLink`,vn(112,l)),S(3),$(`routerLink`,vn(113,l)),S(3),$(`disabled`,!0)(`routerLink`,vn(114,l)),S(29),$(`active`,!0)(`routerLink`,vn(115,l)),S(13),$(`routerLink`,vn(116,l)),S(6),$(`routerLink`,vn(117,l)),S(6),$(`routerLink`,vn(118,l)),S(8),$(`routerLink`,vn(119,l)),S(6),$(`disabled`,!0)(`routerLink`,vn(120,l)),S(30),$(`active`,!0),S(12),$(`routerLink`,vn(121,l)),S(4),$(`routerLink`,vn(122,l)),S(4),$(`routerLink`,vn(123,l)),S(13),$(`disabled`,!0))},dependencies:[Vle,UU,Za,DU,Xa,E,Kle,Wle,qU,fi,Nx,gx,Rp,mx,c],encapsulation:2})}};export{w as NavsComponent};