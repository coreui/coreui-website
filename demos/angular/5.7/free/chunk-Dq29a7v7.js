import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{Cn as Za,E as Ele,Ft as Qle,Ki as ui,Lr as kU,Ot as P,Tn as Zle,a as A,dn as Xa,ea as vn,gr as fx,h as Ce,l as B,na as w,t as $,vi as pU,zt as Re}from"./main-ZNGSRLVT.js";var l=()=>[];var f=class o{static{this.ɵfac=function(m){return new(m||o)}}static{this.ɵcmp=A({type:o,selectors:[[`app-paginations`]],decls:413,vars:74,consts:[[`xs`,`12`],[`href`,`components/pagination`,`title`,`Pagination`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/pagination`],[`aria-label`,`Page navigation example`],[`cPageLink`,``,3,`routerLink`],[`href`,`components/pagination#working-with-icons`],[`aria-label`,`Previous`],[`aria-hidden`,`true`],[`aria-label`,`Next`],[`href`,`components/pagination#disabled-and-active-states`],[`aria-label`,`Previous`,3,`disabled`],[3,`active`],[`href`,`components/pagination#sizing`],[`aria-label`,`Page navigation example`,`size`,`lg`],[`aria-label`,`Page navigation example`,`size`,`sm`],[`href`,`https://coreui.io/docs/utilities/flex/`],[`href`,`components/pagination#aligment`],[`align`,`center`,`aria-label`,`Page navigation example`],[3,`disabled`],[`align`,`end`,`aria-label`,`Page navigation example`]],template:function(m,L){m&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Pagination`),B(),Ce(12,`
      `),B(),Ce(13,`
      `),P(14,`c-card-body`),Ce(15,`
        `),P(16,`p`,3),Ce(17,`
          We use a large block of connected links for our pagination, making links hard to miss
          and easily scalable\u2014all while providing large hit areas. Pagination is built with list
          HTML elements so screen readers can announce the number of available links. Use a
          wrapping `),P(18,`code`),Ce(19,`<nav>`),B(),Ce(20,` element to identify it as a navigation section to
          screen readers and other assistive technologies.
        `),B(),Ce(21,`
        `),P(22,`p`,3),Ce(23,`
          In addition, as pages likely have more than one such navigation section, it's
          advisable to provide a descriptive `),P(24,`code`),Ce(25,`aria-label`),B(),Ce(26,` for the
          `),P(27,`code`),Ce(28,`<nav>`),B(),Ce(29,` to reflect its purpose. For example, if the pagination
          component is used to navigate between a set of search results, an appropriate label
          could be `),P(30,`code`),Ce(31,`aria-label="Search results pages"`),B(),Ce(32,`.
        `),B(),Ce(33,`
        `),P(34,`app-docs-example`,4),Ce(35,`
          `),P(36,`c-pagination`,5),Ce(37,`
            `),P(38,`c-page-item`),Ce(39,`
              `),P(40,`a`,6),Ce(41,`Previous`),B(),Ce(42,`
            `),B(),Ce(43,`
            `),P(44,`c-page-item`),Ce(45,`
              `),P(46,`a`,6),Ce(47,`1`),B(),Ce(48,`
            `),B(),Ce(49,`
            `),P(50,`c-page-item`),Ce(51,`
              `),P(52,`a`,6),Ce(53,`2`),B(),Ce(54,`
            `),B(),Ce(55,`
            `),P(56,`c-page-item`),Ce(57,`
              `),P(58,`a`,6),Ce(59,`3`),B(),Ce(60,`
            `),B(),Ce(61,`
            `),P(62,`c-page-item`),Ce(63,`
              `),P(64,`a`,6),Ce(65,`Next`),B(),Ce(66,`
            `),B(),Ce(67,`
          `),B(),Ce(68,`
        `),B(),Ce(69,`
      `),B(),Ce(70,`
    `),B(),Ce(71,`
  `),B(),Ce(72,`
  `),P(73,`c-col`,0),Ce(74,`
    `),P(75,`c-card`,2),Ce(76,`
      `),P(77,`c-card-header`),Ce(78,`
        `),P(79,`strong`),Ce(80,`Angular Pagination`),B(),Ce(81,` `),P(82,`small`),Ce(83,`Working with icons`),B(),Ce(84,`
      `),B(),Ce(85,`
      `),P(86,`c-card-body`),Ce(87,`
        `),P(88,`p`,3),Ce(89,`
          Looking to use an icon or symbol in place of text for some pagination links? Be sure
          to provide proper screen reader support with `),P(90,`code`),Ce(91,`aria`),B(),Ce(92,` attributes.
        `),B(),Ce(93,`
        `),P(94,`app-docs-example`,7),Ce(95,`
          `),P(96,`c-pagination`,5),Ce(97,`
            `),P(98,`c-page-item`,8),Ce(99,`
              `),P(100,`a`,6)(101,`span`,9),Ce(102,`«`),B()(),Ce(103,`
            `),B(),Ce(104,`
            `),P(105,`c-page-item`),Ce(106,`
              `),P(107,`a`,6),Ce(108,`1`),B(),Ce(109,`
            `),B(),Ce(110,`
            `),P(111,`c-page-item`),Ce(112,`
              `),P(113,`a`,6),Ce(114,`2`),B(),Ce(115,`
            `),B(),Ce(116,`
            `),P(117,`c-page-item`),Ce(118,`
              `),P(119,`a`,6),Ce(120,`3`),B(),Ce(121,`
            `),B(),Ce(122,`
            `),P(123,`c-page-item`,10),Ce(124,`
              `),P(125,`a`,6)(126,`span`,9),Ce(127,`»`),B()(),Ce(128,`
            `),B(),Ce(129,`
          `),B(),Ce(130,`
        `),B(),Ce(131,`
      `),B(),Ce(132,`
    `),B(),Ce(133,`
  `),B(),Ce(134,`
  `),P(135,`c-col`,0),Ce(136,`
    `),P(137,`c-card`,2),Ce(138,`
      `),P(139,`c-card-header`),Ce(140,`
        `),P(141,`strong`),Ce(142,`Angular Pagination`),B(),Ce(143,` `),P(144,`small`),Ce(145,`Disabled and active states`),B(),Ce(146,`
      `),B(),Ce(147,`
      `),P(148,`c-card-body`),Ce(149,`
        `),P(150,`p`,3),Ce(151,`
          Pagination links are customizable for different circumstances. Use
          `),P(152,`code`),Ce(153,`disabled`),B(),Ce(154,` for links that appear un-clickable and `),P(155,`code`),Ce(156,`.active`),B(),Ce(157,` to
          indicate the current page.
        `),B(),Ce(158,`
        `),P(159,`p`,3),Ce(160,`
          While the `),P(161,`code`),Ce(162,`disabled`),B(),Ce(163,` prop uses `),P(164,`code`),Ce(165,`pointer-events: none`),B(),Ce(166,` to
          `),P(167,`em`),Ce(168,`try`),B(),Ce(169,` to disable the link functionality of `),P(170,`code`),Ce(171,`<a>`),B(),Ce(172,`s, that CSS
          property is not yet standardized and doesn'taccount for keyboard navigation. As
          such, we always add `),P(173,`code`),Ce(174,`tabindex="-1"`),B(),Ce(175,` on disabled links and use
          custom JavaScript to fully disable their functionality.
        `),B(),Ce(176,`
        `),P(177,`app-docs-example`,11),Ce(178,`
          `),P(179,`c-pagination`,5),Ce(180,`
            `),P(181,`c-page-item`,12),Ce(182,`
              `),P(183,`a`,6)(184,`span`,9),Ce(185,`«`),B()(),Ce(186,`
            `),B(),Ce(187,`
            `),P(188,`c-page-item`,13),Ce(189,`
              `),P(190,`a`,6),Ce(191,`1`),B(),Ce(192,`
            `),B(),Ce(193,`
            `),P(194,`c-page-item`),Ce(195,`
              `),P(196,`a`,6),Ce(197,`2`),B(),Ce(198,`
            `),B(),Ce(199,`
            `),P(200,`c-page-item`),Ce(201,`
              `),P(202,`a`,6),Ce(203,`3`),B(),Ce(204,`
            `),B(),Ce(205,`
            `),P(206,`c-page-item`,10),Ce(207,`
              `),P(208,`a`,6)(209,`span`,9),Ce(210,`»`),B()(),Ce(211,`
            `),B(),Ce(212,`
          `),B(),Ce(213,`
        `),B(),Ce(214,`
      `),B(),Ce(215,`
    `),B(),Ce(216,`
  `),B(),Ce(217,`
  `),P(218,`c-col`,0),Ce(219,`
    `),P(220,`c-card`,2),Ce(221,`
      `),P(222,`c-card-header`),Ce(223,`
        `),P(224,`strong`),Ce(225,`Angular Pagination`),B(),Ce(226,` `),P(227,`small`),Ce(228,`Sizing`),B(),Ce(229,`
      `),B(),Ce(230,`
      `),P(231,`c-card-body`),Ce(232,`
        `),P(233,`p`,3),Ce(234,`
          Fancy larger or smaller pagination? Add `),P(235,`code`),Ce(236,`sizing="lg"`),B(),Ce(237,` or
          `),P(238,`code`),Ce(239,`sizing="sm"`),B(),Ce(240,` for additional sizes.
        `),B(),Ce(241,`
        `),P(242,`app-docs-example`,14),Ce(243,`
          `),P(244,`c-pagination`,15),Ce(245,`
            `),P(246,`c-page-item`),Ce(247,`
              `),P(248,`a`,6),Ce(249,`Previous`),B(),Ce(250,`
            `),B(),Ce(251,`
            `),P(252,`c-page-item`),Ce(253,`
              `),P(254,`a`,6),Ce(255,`1`),B(),Ce(256,`
            `),B(),Ce(257,`
            `),P(258,`c-page-item`),Ce(259,`
              `),P(260,`a`,6),Ce(261,`2`),B(),Ce(262,`
            `),B(),Ce(263,`
            `),P(264,`c-page-item`),Ce(265,`
              `),P(266,`a`,6),Ce(267,`3`),B(),Ce(268,`
            `),B(),Ce(269,`
            `),P(270,`c-page-item`),Ce(271,`
              `),P(272,`a`,6),Ce(273,`Next`),B(),Ce(274,`
            `),B(),Ce(275,`
          `),B(),Ce(276,`
        `),B(),Ce(277,`
        `),P(278,`app-docs-example`,14),Ce(279,`
          `),P(280,`c-pagination`,16),Ce(281,`
            `),P(282,`c-page-item`),Ce(283,`
              `),P(284,`a`,6),Ce(285,`Previous`),B(),Ce(286,`
            `),B(),Ce(287,`
            `),P(288,`c-page-item`),Ce(289,`
              `),P(290,`a`,6),Ce(291,`1`),B(),Ce(292,`
            `),B(),Ce(293,`
            `),P(294,`c-page-item`),Ce(295,`
              `),P(296,`a`,6),Ce(297,`2`),B(),Ce(298,`
            `),B(),Ce(299,`
            `),P(300,`c-page-item`),Ce(301,`
              `),P(302,`a`,6),Ce(303,`3`),B(),Ce(304,`
            `),B(),Ce(305,`
            `),P(306,`c-page-item`),Ce(307,`
              `),P(308,`a`,6),Ce(309,`Next`),B(),Ce(310,`
            `),B(),Ce(311,`
          `),B(),Ce(312,`
        `),B(),Ce(313,`
      `),B(),Ce(314,`
    `),B(),Ce(315,`
  `),B(),Ce(316,`
  `),P(317,`c-col`,0),Ce(318,`
    `),P(319,`c-card`,2),Ce(320,`
      `),P(321,`c-card-header`),Ce(322,`
        `),P(323,`strong`),Ce(324,`Angular Pagination`),B(),Ce(325,` `),P(326,`small`),Ce(327,`Alignment`),B(),Ce(328,`
      `),B(),Ce(329,`
      `),P(330,`c-card-body`),Ce(331,`
        `),P(332,`p`,3),Ce(333,`
          Change the alignment of pagination components with
          `),P(334,`a`,17),Ce(335,`flexbox utilities`),B(),Ce(336,`.
        `),B(),Ce(337,`
        `),P(338,`app-docs-example`,18),Ce(339,`
          `),P(340,`c-pagination`,19),Ce(341,`
            `),P(342,`c-page-item`,20),Ce(343,`
              `),P(344,`a`,6),Ce(345,`Previous`),B(),Ce(346,`
            `),B(),Ce(347,`
            `),P(348,`c-page-item`),Ce(349,`
              `),P(350,`a`,6),Ce(351,`1`),B(),Ce(352,`
            `),B(),Ce(353,`
            `),P(354,`c-page-item`),Ce(355,`
              `),P(356,`a`,6),Ce(357,`2`),B(),Ce(358,`
            `),B(),Ce(359,`
            `),P(360,`c-page-item`),Ce(361,`
              `),P(362,`a`,6),Ce(363,`3`),B(),Ce(364,`
            `),B(),Ce(365,`
            `),P(366,`c-page-item`),Ce(367,`
              `),P(368,`a`,6),Ce(369,`Next`),B(),Ce(370,`
            `),B(),Ce(371,`
          `),B(),Ce(372,`
        `),B(),Ce(373,`
        `),P(374,`app-docs-example`,18),Ce(375,`
          `),P(376,`c-pagination`,21),Ce(377,`
            `),P(378,`c-page-item`,20),Ce(379,`
              `),P(380,`a`,6),Ce(381,`Previous`),B(),Ce(382,`
            `),B(),Ce(383,`
            `),P(384,`c-page-item`),Ce(385,`
              `),P(386,`a`,6),Ce(387,`1`),B(),Ce(388,`
            `),B(),Ce(389,`
            `),P(390,`c-page-item`),Ce(391,`
              `),P(392,`a`,6),Ce(393,`2`),B(),Ce(394,`
            `),B(),Ce(395,`
            `),P(396,`c-page-item`),Ce(397,`
              `),P(398,`a`,6),Ce(399,`3`),B(),Ce(400,`
            `),B(),Ce(401,`
            `),P(402,`c-page-item`),Ce(403,`
              `),P(404,`a`,6),Ce(405,`Next`),B(),Ce(406,`
            `),B(),Ce(407,`
          `),B(),Ce(408,`
        `),B(),Ce(409,`
      `),B(),Ce(410,`
    `),B(),Ce(411,`
  `),B(),Ce(412,`
`),B()),m&2&&(w(40),$(`routerLink`,vn(39,l)),w(6),$(`routerLink`,vn(40,l)),w(6),$(`routerLink`,vn(41,l)),w(6),$(`routerLink`,vn(42,l)),w(6),$(`routerLink`,vn(43,l)),w(36),$(`routerLink`,vn(44,l)),w(7),$(`routerLink`,vn(45,l)),w(6),$(`routerLink`,vn(46,l)),w(6),$(`routerLink`,vn(47,l)),w(6),$(`routerLink`,vn(48,l)),w(56),$(`disabled`,!0),w(2),$(`routerLink`,vn(49,l)),w(5),$(`active`,!0),w(2),$(`routerLink`,vn(50,l)),w(6),$(`routerLink`,vn(51,l)),w(6),$(`routerLink`,vn(52,l)),w(6),$(`routerLink`,vn(53,l)),w(40),$(`routerLink`,vn(54,l)),w(6),$(`routerLink`,vn(55,l)),w(6),$(`routerLink`,vn(56,l)),w(6),$(`routerLink`,vn(57,l)),w(6),$(`routerLink`,vn(58,l)),w(12),$(`routerLink`,vn(59,l)),w(6),$(`routerLink`,vn(60,l)),w(6),$(`routerLink`,vn(61,l)),w(6),$(`routerLink`,vn(62,l)),w(6),$(`routerLink`,vn(63,l)),w(34),$(`disabled`,!0),w(2),$(`routerLink`,vn(64,l)),w(6),$(`routerLink`,vn(65,l)),w(6),$(`routerLink`,vn(66,l)),w(6),$(`routerLink`,vn(67,l)),w(6),$(`routerLink`,vn(68,l)),w(10),$(`disabled`,!0),w(2),$(`routerLink`,vn(69,l)),w(6),$(`routerLink`,vn(70,l)),w(6),$(`routerLink`,vn(71,l)),w(6),$(`routerLink`,vn(72,l)),w(6),$(`routerLink`,vn(73,l)))},dependencies:[Ele,kU,Za,pU,Xa,E,Zle,Qle,fx,ui,c],encapsulation:2})}};export{f as PaginationsComponent};