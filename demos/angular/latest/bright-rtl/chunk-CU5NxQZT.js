import"./chunk-BZWquFZV.js";import"./chunk-DE4RsJl4.js";import{t as $}from"./chunk-CABQj6r9.js";import{t as c}from"./chunk-D3SmajYK.js";import{Ai as Mm,Eo as xC,F as I1,Gn as nh,Gt as bV,Ia as hu,Mi as Nm,Ri as Pb,Ya as lw,Yi as UC,_n as gi,bt as U2,ir as t1,qa as ls,ur as vV,vr as xo,z as Io}from"./main-E24DCJEZ.js";var l=()=>[];var f=class o{static{this.ɵfac=function(m){return new(m||o)}}static{this.ɵcmp=Pb({type:o,selectors:[[`app-paginations`]],decls:413,vars:74,consts:[[`xs`,`12`],[`href`,`components/pagination`,`title`,`Pagination`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/pagination`],[`aria-label`,`Page navigation example`],[`cPageLink`,``,3,`routerLink`],[`href`,`components/pagination#working-with-icons`],[`aria-label`,`Previous`],[`aria-hidden`,`true`],[`aria-label`,`Next`],[`href`,`components/pagination#disabled-and-active-states`],[`aria-label`,`Previous`,3,`disabled`],[3,`active`],[`href`,`components/pagination#sizing`],[`aria-label`,`Page navigation example`,`size`,`lg`],[`aria-label`,`Page navigation example`,`size`,`sm`],[`href`,`https://coreui.io/docs/utilities/flex/`],[`href`,`components/pagination#aligment`],[`align`,`center`,`aria-label`,`Page navigation example`],[3,`disabled`],[`align`,`end`,`aria-label`,`Page navigation example`]],template:function(m,L){m&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Pagination`),hu(),xC(12,`
      `),hu(),xC(13,`
      `),ls(14,`c-card-body`),xC(15,`
        `),ls(16,`p`,3),xC(17,`
          We use a large block of connected links for our pagination, making links hard to miss
          and easily scalable\u2014all while providing large hit areas. Pagination is built with list
          HTML elements so screen readers can announce the number of available links. Use a
          wrapping `),ls(18,`code`),xC(19,`<nav>`),hu(),xC(20,` element to identify it as a navigation section to
          screen readers and other assistive technologies.
        `),hu(),xC(21,`
        `),ls(22,`p`,3),xC(23,`
          In addition, as pages likely have more than one such navigation section, it's
          advisable to provide a descriptive `),ls(24,`code`),xC(25,`aria-label`),hu(),xC(26,` for the
          `),ls(27,`code`),xC(28,`<nav>`),hu(),xC(29,` to reflect its purpose. For example, if the pagination
          component is used to navigate between a set of search results, an appropriate label
          could be `),ls(30,`code`),xC(31,`aria-label="Search results pages"`),hu(),xC(32,`.
        `),hu(),xC(33,`
        `),ls(34,`app-docs-example`,4),xC(35,`
          `),ls(36,`c-pagination`,5),xC(37,`
            `),ls(38,`c-page-item`),xC(39,`
              `),ls(40,`a`,6),xC(41,`Previous`),hu(),xC(42,`
            `),hu(),xC(43,`
            `),ls(44,`c-page-item`),xC(45,`
              `),ls(46,`a`,6),xC(47,`1`),hu(),xC(48,`
            `),hu(),xC(49,`
            `),ls(50,`c-page-item`),xC(51,`
              `),ls(52,`a`,6),xC(53,`2`),hu(),xC(54,`
            `),hu(),xC(55,`
            `),ls(56,`c-page-item`),xC(57,`
              `),ls(58,`a`,6),xC(59,`3`),hu(),xC(60,`
            `),hu(),xC(61,`
            `),ls(62,`c-page-item`),xC(63,`
              `),ls(64,`a`,6),xC(65,`Next`),hu(),xC(66,`
            `),hu(),xC(67,`
          `),hu(),xC(68,`
        `),hu(),xC(69,`
      `),hu(),xC(70,`
    `),hu(),xC(71,`
  `),hu(),xC(72,`
  `),ls(73,`c-col`,0),xC(74,`
    `),ls(75,`c-card`,2),xC(76,`
      `),ls(77,`c-card-header`),xC(78,`
        `),ls(79,`strong`),xC(80,`Angular Pagination`),hu(),xC(81,` `),ls(82,`small`),xC(83,`Working with icons`),hu(),xC(84,`
      `),hu(),xC(85,`
      `),ls(86,`c-card-body`),xC(87,`
        `),ls(88,`p`,3),xC(89,`
          Looking to use an icon or symbol in place of text for some pagination links? Be sure
          to provide proper screen reader support with `),ls(90,`code`),xC(91,`aria`),hu(),xC(92,` attributes.
        `),hu(),xC(93,`
        `),ls(94,`app-docs-example`,7),xC(95,`
          `),ls(96,`c-pagination`,5),xC(97,`
            `),ls(98,`c-page-item`,8),xC(99,`
              `),ls(100,`a`,6)(101,`span`,9),xC(102,`«`),hu()(),xC(103,`
            `),hu(),xC(104,`
            `),ls(105,`c-page-item`),xC(106,`
              `),ls(107,`a`,6),xC(108,`1`),hu(),xC(109,`
            `),hu(),xC(110,`
            `),ls(111,`c-page-item`),xC(112,`
              `),ls(113,`a`,6),xC(114,`2`),hu(),xC(115,`
            `),hu(),xC(116,`
            `),ls(117,`c-page-item`),xC(118,`
              `),ls(119,`a`,6),xC(120,`3`),hu(),xC(121,`
            `),hu(),xC(122,`
            `),ls(123,`c-page-item`,10),xC(124,`
              `),ls(125,`a`,6)(126,`span`,9),xC(127,`»`),hu()(),xC(128,`
            `),hu(),xC(129,`
          `),hu(),xC(130,`
        `),hu(),xC(131,`
      `),hu(),xC(132,`
    `),hu(),xC(133,`
  `),hu(),xC(134,`
  `),ls(135,`c-col`,0),xC(136,`
    `),ls(137,`c-card`,2),xC(138,`
      `),ls(139,`c-card-header`),xC(140,`
        `),ls(141,`strong`),xC(142,`Angular Pagination`),hu(),xC(143,` `),ls(144,`small`),xC(145,`Disabled and active states`),hu(),xC(146,`
      `),hu(),xC(147,`
      `),ls(148,`c-card-body`),xC(149,`
        `),ls(150,`p`,3),xC(151,`
          Pagination links are customizable for different circumstances. Use
          `),ls(152,`code`),xC(153,`disabled`),hu(),xC(154,` for links that appear un-clickable and `),ls(155,`code`),xC(156,`.active`),hu(),xC(157,` to
          indicate the current page.
        `),hu(),xC(158,`
        `),ls(159,`p`,3),xC(160,`
          While the `),ls(161,`code`),xC(162,`disabled`),hu(),xC(163,` prop uses `),ls(164,`code`),xC(165,`pointer-events: none`),hu(),xC(166,` to
          `),ls(167,`em`),xC(168,`try`),hu(),xC(169,` to disable the link functionality of `),ls(170,`code`),xC(171,`<a>`),hu(),xC(172,`s, that CSS
          property is not yet standardized and doesn'taccount for keyboard navigation. As
          such, we always add `),ls(173,`code`),xC(174,`tabindex="-1"`),hu(),xC(175,` on disabled links and use
          custom JavaScript to fully disable their functionality.
        `),hu(),xC(176,`
        `),ls(177,`app-docs-example`,11),xC(178,`
          `),ls(179,`c-pagination`,5),xC(180,`
            `),ls(181,`c-page-item`,12),xC(182,`
              `),ls(183,`a`,6)(184,`span`,9),xC(185,`«`),hu()(),xC(186,`
            `),hu(),xC(187,`
            `),ls(188,`c-page-item`,13),xC(189,`
              `),ls(190,`a`,6),xC(191,`1`),hu(),xC(192,`
            `),hu(),xC(193,`
            `),ls(194,`c-page-item`),xC(195,`
              `),ls(196,`a`,6),xC(197,`2`),hu(),xC(198,`
            `),hu(),xC(199,`
            `),ls(200,`c-page-item`),xC(201,`
              `),ls(202,`a`,6),xC(203,`3`),hu(),xC(204,`
            `),hu(),xC(205,`
            `),ls(206,`c-page-item`,10),xC(207,`
              `),ls(208,`a`,6)(209,`span`,9),xC(210,`»`),hu()(),xC(211,`
            `),hu(),xC(212,`
          `),hu(),xC(213,`
        `),hu(),xC(214,`
      `),hu(),xC(215,`
    `),hu(),xC(216,`
  `),hu(),xC(217,`
  `),ls(218,`c-col`,0),xC(219,`
    `),ls(220,`c-card`,2),xC(221,`
      `),ls(222,`c-card-header`),xC(223,`
        `),ls(224,`strong`),xC(225,`Angular Pagination`),hu(),xC(226,` `),ls(227,`small`),xC(228,`Sizing`),hu(),xC(229,`
      `),hu(),xC(230,`
      `),ls(231,`c-card-body`),xC(232,`
        `),ls(233,`p`,3),xC(234,`
          Fancy larger or smaller pagination? Add `),ls(235,`code`),xC(236,`sizing="lg"`),hu(),xC(237,` or
          `),ls(238,`code`),xC(239,`sizing="sm"`),hu(),xC(240,` for additional sizes.
        `),hu(),xC(241,`
        `),ls(242,`app-docs-example`,14),xC(243,`
          `),ls(244,`c-pagination`,15),xC(245,`
            `),ls(246,`c-page-item`),xC(247,`
              `),ls(248,`a`,6),xC(249,`Previous`),hu(),xC(250,`
            `),hu(),xC(251,`
            `),ls(252,`c-page-item`),xC(253,`
              `),ls(254,`a`,6),xC(255,`1`),hu(),xC(256,`
            `),hu(),xC(257,`
            `),ls(258,`c-page-item`),xC(259,`
              `),ls(260,`a`,6),xC(261,`2`),hu(),xC(262,`
            `),hu(),xC(263,`
            `),ls(264,`c-page-item`),xC(265,`
              `),ls(266,`a`,6),xC(267,`3`),hu(),xC(268,`
            `),hu(),xC(269,`
            `),ls(270,`c-page-item`),xC(271,`
              `),ls(272,`a`,6),xC(273,`Next`),hu(),xC(274,`
            `),hu(),xC(275,`
          `),hu(),xC(276,`
        `),hu(),xC(277,`
        `),ls(278,`app-docs-example`,14),xC(279,`
          `),ls(280,`c-pagination`,16),xC(281,`
            `),ls(282,`c-page-item`),xC(283,`
              `),ls(284,`a`,6),xC(285,`Previous`),hu(),xC(286,`
            `),hu(),xC(287,`
            `),ls(288,`c-page-item`),xC(289,`
              `),ls(290,`a`,6),xC(291,`1`),hu(),xC(292,`
            `),hu(),xC(293,`
            `),ls(294,`c-page-item`),xC(295,`
              `),ls(296,`a`,6),xC(297,`2`),hu(),xC(298,`
            `),hu(),xC(299,`
            `),ls(300,`c-page-item`),xC(301,`
              `),ls(302,`a`,6),xC(303,`3`),hu(),xC(304,`
            `),hu(),xC(305,`
            `),ls(306,`c-page-item`),xC(307,`
              `),ls(308,`a`,6),xC(309,`Next`),hu(),xC(310,`
            `),hu(),xC(311,`
          `),hu(),xC(312,`
        `),hu(),xC(313,`
      `),hu(),xC(314,`
    `),hu(),xC(315,`
  `),hu(),xC(316,`
  `),ls(317,`c-col`,0),xC(318,`
    `),ls(319,`c-card`,2),xC(320,`
      `),ls(321,`c-card-header`),xC(322,`
        `),ls(323,`strong`),xC(324,`Angular Pagination`),hu(),xC(325,` `),ls(326,`small`),xC(327,`Alignment`),hu(),xC(328,`
      `),hu(),xC(329,`
      `),ls(330,`c-card-body`),xC(331,`
        `),ls(332,`p`,3),xC(333,`
          Change the alignment of pagination components with
          `),ls(334,`a`,17),xC(335,`flexbox utilities`),hu(),xC(336,`.
        `),hu(),xC(337,`
        `),ls(338,`app-docs-example`,18),xC(339,`
          `),ls(340,`c-pagination`,19),xC(341,`
            `),ls(342,`c-page-item`,20),xC(343,`
              `),ls(344,`a`,6),xC(345,`Previous`),hu(),xC(346,`
            `),hu(),xC(347,`
            `),ls(348,`c-page-item`),xC(349,`
              `),ls(350,`a`,6),xC(351,`1`),hu(),xC(352,`
            `),hu(),xC(353,`
            `),ls(354,`c-page-item`),xC(355,`
              `),ls(356,`a`,6),xC(357,`2`),hu(),xC(358,`
            `),hu(),xC(359,`
            `),ls(360,`c-page-item`),xC(361,`
              `),ls(362,`a`,6),xC(363,`3`),hu(),xC(364,`
            `),hu(),xC(365,`
            `),ls(366,`c-page-item`),xC(367,`
              `),ls(368,`a`,6),xC(369,`Next`),hu(),xC(370,`
            `),hu(),xC(371,`
          `),hu(),xC(372,`
        `),hu(),xC(373,`
        `),ls(374,`app-docs-example`,18),xC(375,`
          `),ls(376,`c-pagination`,21),xC(377,`
            `),ls(378,`c-page-item`,20),xC(379,`
              `),ls(380,`a`,6),xC(381,`Previous`),hu(),xC(382,`
            `),hu(),xC(383,`
            `),ls(384,`c-page-item`),xC(385,`
              `),ls(386,`a`,6),xC(387,`1`),hu(),xC(388,`
            `),hu(),xC(389,`
            `),ls(390,`c-page-item`),xC(391,`
              `),ls(392,`a`,6),xC(393,`2`),hu(),xC(394,`
            `),hu(),xC(395,`
            `),ls(396,`c-page-item`),xC(397,`
              `),ls(398,`a`,6),xC(399,`3`),hu(),xC(400,`
            `),hu(),xC(401,`
            `),ls(402,`c-page-item`),xC(403,`
              `),ls(404,`a`,6),xC(405,`Next`),hu(),xC(406,`
            `),hu(),xC(407,`
          `),hu(),xC(408,`
        `),hu(),xC(409,`
      `),hu(),xC(410,`
    `),hu(),xC(411,`
  `),hu(),xC(412,`
`),hu()),m&2&&(lw(40),Mm(`routerLink`,UC(39,l)),lw(6),Mm(`routerLink`,UC(40,l)),lw(6),Mm(`routerLink`,UC(41,l)),lw(6),Mm(`routerLink`,UC(42,l)),lw(6),Mm(`routerLink`,UC(43,l)),lw(36),Mm(`routerLink`,UC(44,l)),lw(7),Mm(`routerLink`,UC(45,l)),lw(6),Mm(`routerLink`,UC(46,l)),lw(6),Mm(`routerLink`,UC(47,l)),lw(6),Mm(`routerLink`,UC(48,l)),lw(56),Mm(`disabled`,!0),lw(2),Mm(`routerLink`,UC(49,l)),lw(5),Mm(`active`,!0),lw(2),Mm(`routerLink`,UC(50,l)),lw(6),Mm(`routerLink`,UC(51,l)),lw(6),Mm(`routerLink`,UC(52,l)),lw(6),Mm(`routerLink`,UC(53,l)),lw(40),Mm(`routerLink`,UC(54,l)),lw(6),Mm(`routerLink`,UC(55,l)),lw(6),Mm(`routerLink`,UC(56,l)),lw(6),Mm(`routerLink`,UC(57,l)),lw(6),Mm(`routerLink`,UC(58,l)),lw(12),Mm(`routerLink`,UC(59,l)),lw(6),Mm(`routerLink`,UC(60,l)),lw(6),Mm(`routerLink`,UC(61,l)),lw(6),Mm(`routerLink`,UC(62,l)),lw(6),Mm(`routerLink`,UC(63,l)),lw(34),Mm(`disabled`,!0),lw(2),Mm(`routerLink`,UC(64,l)),lw(6),Mm(`routerLink`,UC(65,l)),lw(6),Mm(`routerLink`,UC(66,l)),lw(6),Mm(`routerLink`,UC(67,l)),lw(6),Mm(`routerLink`,UC(68,l)),lw(10),Mm(`disabled`,!0),lw(2),Mm(`routerLink`,UC(69,l)),lw(6),Mm(`routerLink`,UC(70,l)),lw(6),Mm(`routerLink`,UC(71,l)),lw(6),Mm(`routerLink`,UC(72,l)),lw(6),Mm(`routerLink`,UC(73,l)))},dependencies:[U2,I1,Io,t1,xo,$,bV,vV,nh,gi,c],encapsulation:2})}};export{f as PaginationsComponent};