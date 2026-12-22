import"./chunk-5aCa4hGp.js";import"./chunk-DrefuK_A.js";import{t as $}from"./chunk-CBO1h6w3.js";import{t as c}from"./chunk-DVq_x4BF.js";import{Fa as hu,Jt as ah,Mo as zC,Mt as X2,R as IV,Sn as i1,Va as kC,fr as wV,hn as fi,io as pw,ko as xm,ni as Am,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-C4HXYAOP.js";var l=()=>[];var f=class o{static{this.ɵfac=function(m){return new(m||o)}}static{this.ɵcmp=Hb({type:o,selectors:[[`app-paginations`]],decls:413,vars:74,consts:[[`xs`,`12`],[`href`,`components/pagination`,`title`,`Pagination`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/pagination`],[`aria-label`,`Page navigation example`],[`cPageLink`,``,3,`routerLink`],[`href`,`components/pagination#working-with-icons`],[`aria-label`,`Previous`],[`aria-hidden`,`true`],[`aria-label`,`Next`],[`href`,`components/pagination#disabled-and-active-states`],[`aria-label`,`Previous`,3,`disabled`],[3,`active`],[`href`,`components/pagination#sizing`],[`aria-label`,`Page navigation example`,`size`,`lg`],[`aria-label`,`Page navigation example`,`size`,`sm`],[`href`,`https://coreui.io/docs/utilities/flex/`],[`href`,`components/pagination#aligment`],[`align`,`center`,`aria-label`,`Page navigation example`],[3,`disabled`],[`align`,`end`,`aria-label`,`Page navigation example`]],template:function(m,L){m&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Pagination`),hu(),kC(12,`
      `),hu(),kC(13,`
      `),cs(14,`c-card-body`),kC(15,`
        `),cs(16,`p`,3),kC(17,`
          We use a large block of connected links for our pagination, making links hard to miss
          and easily scalable\u2014all while providing large hit areas. Pagination is built with list
          HTML elements so screen readers can announce the number of available links. Use a
          wrapping `),cs(18,`code`),kC(19,`<nav>`),hu(),kC(20,` element to identify it as a navigation section to
          screen readers and other assistive technologies.
        `),hu(),kC(21,`
        `),cs(22,`p`,3),kC(23,`
          In addition, as pages likely have more than one such navigation section, it's
          advisable to provide a descriptive `),cs(24,`code`),kC(25,`aria-label`),hu(),kC(26,` for the
          `),cs(27,`code`),kC(28,`<nav>`),hu(),kC(29,` to reflect its purpose. For example, if the pagination
          component is used to navigate between a set of search results, an appropriate label
          could be `),cs(30,`code`),kC(31,`aria-label="Search results pages"`),hu(),kC(32,`.
        `),hu(),kC(33,`
        `),cs(34,`app-docs-example`,4),kC(35,`
          `),cs(36,`c-pagination`,5),kC(37,`
            `),cs(38,`c-page-item`),kC(39,`
              `),cs(40,`a`,6),kC(41,`Previous`),hu(),kC(42,`
            `),hu(),kC(43,`
            `),cs(44,`c-page-item`),kC(45,`
              `),cs(46,`a`,6),kC(47,`1`),hu(),kC(48,`
            `),hu(),kC(49,`
            `),cs(50,`c-page-item`),kC(51,`
              `),cs(52,`a`,6),kC(53,`2`),hu(),kC(54,`
            `),hu(),kC(55,`
            `),cs(56,`c-page-item`),kC(57,`
              `),cs(58,`a`,6),kC(59,`3`),hu(),kC(60,`
            `),hu(),kC(61,`
            `),cs(62,`c-page-item`),kC(63,`
              `),cs(64,`a`,6),kC(65,`Next`),hu(),kC(66,`
            `),hu(),kC(67,`
          `),hu(),kC(68,`
        `),hu(),kC(69,`
      `),hu(),kC(70,`
    `),hu(),kC(71,`
  `),hu(),kC(72,`
  `),cs(73,`c-col`,0),kC(74,`
    `),cs(75,`c-card`,2),kC(76,`
      `),cs(77,`c-card-header`),kC(78,`
        `),cs(79,`strong`),kC(80,`Angular Pagination`),hu(),kC(81,` `),cs(82,`small`),kC(83,`Working with icons`),hu(),kC(84,`
      `),hu(),kC(85,`
      `),cs(86,`c-card-body`),kC(87,`
        `),cs(88,`p`,3),kC(89,`
          Looking to use an icon or symbol in place of text for some pagination links? Be sure
          to provide proper screen reader support with `),cs(90,`code`),kC(91,`aria`),hu(),kC(92,` attributes.
        `),hu(),kC(93,`
        `),cs(94,`app-docs-example`,7),kC(95,`
          `),cs(96,`c-pagination`,5),kC(97,`
            `),cs(98,`c-page-item`,8),kC(99,`
              `),cs(100,`a`,6)(101,`span`,9),kC(102,`«`),hu()(),kC(103,`
            `),hu(),kC(104,`
            `),cs(105,`c-page-item`),kC(106,`
              `),cs(107,`a`,6),kC(108,`1`),hu(),kC(109,`
            `),hu(),kC(110,`
            `),cs(111,`c-page-item`),kC(112,`
              `),cs(113,`a`,6),kC(114,`2`),hu(),kC(115,`
            `),hu(),kC(116,`
            `),cs(117,`c-page-item`),kC(118,`
              `),cs(119,`a`,6),kC(120,`3`),hu(),kC(121,`
            `),hu(),kC(122,`
            `),cs(123,`c-page-item`,10),kC(124,`
              `),cs(125,`a`,6)(126,`span`,9),kC(127,`»`),hu()(),kC(128,`
            `),hu(),kC(129,`
          `),hu(),kC(130,`
        `),hu(),kC(131,`
      `),hu(),kC(132,`
    `),hu(),kC(133,`
  `),hu(),kC(134,`
  `),cs(135,`c-col`,0),kC(136,`
    `),cs(137,`c-card`,2),kC(138,`
      `),cs(139,`c-card-header`),kC(140,`
        `),cs(141,`strong`),kC(142,`Angular Pagination`),hu(),kC(143,` `),cs(144,`small`),kC(145,`Disabled and active states`),hu(),kC(146,`
      `),hu(),kC(147,`
      `),cs(148,`c-card-body`),kC(149,`
        `),cs(150,`p`,3),kC(151,`
          Pagination links are customizable for different circumstances. Use
          `),cs(152,`code`),kC(153,`disabled`),hu(),kC(154,` for links that appear un-clickable and `),cs(155,`code`),kC(156,`.active`),hu(),kC(157,` to
          indicate the current page.
        `),hu(),kC(158,`
        `),cs(159,`p`,3),kC(160,`
          While the `),cs(161,`code`),kC(162,`disabled`),hu(),kC(163,` prop uses `),cs(164,`code`),kC(165,`pointer-events: none`),hu(),kC(166,` to
          `),cs(167,`em`),kC(168,`try`),hu(),kC(169,` to disable the link functionality of `),cs(170,`code`),kC(171,`<a>`),hu(),kC(172,`s, that CSS
          property is not yet standardized and doesn'taccount for keyboard navigation. As
          such, we always add `),cs(173,`code`),kC(174,`tabindex="-1"`),hu(),kC(175,` on disabled links and use
          custom JavaScript to fully disable their functionality.
        `),hu(),kC(176,`
        `),cs(177,`app-docs-example`,11),kC(178,`
          `),cs(179,`c-pagination`,5),kC(180,`
            `),cs(181,`c-page-item`,12),kC(182,`
              `),cs(183,`a`,6)(184,`span`,9),kC(185,`«`),hu()(),kC(186,`
            `),hu(),kC(187,`
            `),cs(188,`c-page-item`,13),kC(189,`
              `),cs(190,`a`,6),kC(191,`1`),hu(),kC(192,`
            `),hu(),kC(193,`
            `),cs(194,`c-page-item`),kC(195,`
              `),cs(196,`a`,6),kC(197,`2`),hu(),kC(198,`
            `),hu(),kC(199,`
            `),cs(200,`c-page-item`),kC(201,`
              `),cs(202,`a`,6),kC(203,`3`),hu(),kC(204,`
            `),hu(),kC(205,`
            `),cs(206,`c-page-item`,10),kC(207,`
              `),cs(208,`a`,6)(209,`span`,9),kC(210,`»`),hu()(),kC(211,`
            `),hu(),kC(212,`
          `),hu(),kC(213,`
        `),hu(),kC(214,`
      `),hu(),kC(215,`
    `),hu(),kC(216,`
  `),hu(),kC(217,`
  `),cs(218,`c-col`,0),kC(219,`
    `),cs(220,`c-card`,2),kC(221,`
      `),cs(222,`c-card-header`),kC(223,`
        `),cs(224,`strong`),kC(225,`Angular Pagination`),hu(),kC(226,` `),cs(227,`small`),kC(228,`Sizing`),hu(),kC(229,`
      `),hu(),kC(230,`
      `),cs(231,`c-card-body`),kC(232,`
        `),cs(233,`p`,3),kC(234,`
          Fancy larger or smaller pagination? Add `),cs(235,`code`),kC(236,`sizing="lg"`),hu(),kC(237,` or
          `),cs(238,`code`),kC(239,`sizing="sm"`),hu(),kC(240,` for additional sizes.
        `),hu(),kC(241,`
        `),cs(242,`app-docs-example`,14),kC(243,`
          `),cs(244,`c-pagination`,15),kC(245,`
            `),cs(246,`c-page-item`),kC(247,`
              `),cs(248,`a`,6),kC(249,`Previous`),hu(),kC(250,`
            `),hu(),kC(251,`
            `),cs(252,`c-page-item`),kC(253,`
              `),cs(254,`a`,6),kC(255,`1`),hu(),kC(256,`
            `),hu(),kC(257,`
            `),cs(258,`c-page-item`),kC(259,`
              `),cs(260,`a`,6),kC(261,`2`),hu(),kC(262,`
            `),hu(),kC(263,`
            `),cs(264,`c-page-item`),kC(265,`
              `),cs(266,`a`,6),kC(267,`3`),hu(),kC(268,`
            `),hu(),kC(269,`
            `),cs(270,`c-page-item`),kC(271,`
              `),cs(272,`a`,6),kC(273,`Next`),hu(),kC(274,`
            `),hu(),kC(275,`
          `),hu(),kC(276,`
        `),hu(),kC(277,`
        `),cs(278,`app-docs-example`,14),kC(279,`
          `),cs(280,`c-pagination`,16),kC(281,`
            `),cs(282,`c-page-item`),kC(283,`
              `),cs(284,`a`,6),kC(285,`Previous`),hu(),kC(286,`
            `),hu(),kC(287,`
            `),cs(288,`c-page-item`),kC(289,`
              `),cs(290,`a`,6),kC(291,`1`),hu(),kC(292,`
            `),hu(),kC(293,`
            `),cs(294,`c-page-item`),kC(295,`
              `),cs(296,`a`,6),kC(297,`2`),hu(),kC(298,`
            `),hu(),kC(299,`
            `),cs(300,`c-page-item`),kC(301,`
              `),cs(302,`a`,6),kC(303,`3`),hu(),kC(304,`
            `),hu(),kC(305,`
            `),cs(306,`c-page-item`),kC(307,`
              `),cs(308,`a`,6),kC(309,`Next`),hu(),kC(310,`
            `),hu(),kC(311,`
          `),hu(),kC(312,`
        `),hu(),kC(313,`
      `),hu(),kC(314,`
    `),hu(),kC(315,`
  `),hu(),kC(316,`
  `),cs(317,`c-col`,0),kC(318,`
    `),cs(319,`c-card`,2),kC(320,`
      `),cs(321,`c-card-header`),kC(322,`
        `),cs(323,`strong`),kC(324,`Angular Pagination`),hu(),kC(325,` `),cs(326,`small`),kC(327,`Alignment`),hu(),kC(328,`
      `),hu(),kC(329,`
      `),cs(330,`c-card-body`),kC(331,`
        `),cs(332,`p`,3),kC(333,`
          Change the alignment of pagination components with
          `),cs(334,`a`,17),kC(335,`flexbox utilities`),hu(),kC(336,`.
        `),hu(),kC(337,`
        `),cs(338,`app-docs-example`,18),kC(339,`
          `),cs(340,`c-pagination`,19),kC(341,`
            `),cs(342,`c-page-item`,20),kC(343,`
              `),cs(344,`a`,6),kC(345,`Previous`),hu(),kC(346,`
            `),hu(),kC(347,`
            `),cs(348,`c-page-item`),kC(349,`
              `),cs(350,`a`,6),kC(351,`1`),hu(),kC(352,`
            `),hu(),kC(353,`
            `),cs(354,`c-page-item`),kC(355,`
              `),cs(356,`a`,6),kC(357,`2`),hu(),kC(358,`
            `),hu(),kC(359,`
            `),cs(360,`c-page-item`),kC(361,`
              `),cs(362,`a`,6),kC(363,`3`),hu(),kC(364,`
            `),hu(),kC(365,`
            `),cs(366,`c-page-item`),kC(367,`
              `),cs(368,`a`,6),kC(369,`Next`),hu(),kC(370,`
            `),hu(),kC(371,`
          `),hu(),kC(372,`
        `),hu(),kC(373,`
        `),cs(374,`app-docs-example`,18),kC(375,`
          `),cs(376,`c-pagination`,21),kC(377,`
            `),cs(378,`c-page-item`,20),kC(379,`
              `),cs(380,`a`,6),kC(381,`Previous`),hu(),kC(382,`
            `),hu(),kC(383,`
            `),cs(384,`c-page-item`),kC(385,`
              `),cs(386,`a`,6),kC(387,`1`),hu(),kC(388,`
            `),hu(),kC(389,`
            `),cs(390,`c-page-item`),kC(391,`
              `),cs(392,`a`,6),kC(393,`2`),hu(),kC(394,`
            `),hu(),kC(395,`
            `),cs(396,`c-page-item`),kC(397,`
              `),cs(398,`a`,6),kC(399,`3`),hu(),kC(400,`
            `),hu(),kC(401,`
            `),cs(402,`c-page-item`),kC(403,`
              `),cs(404,`a`,6),kC(405,`Next`),hu(),kC(406,`
            `),hu(),kC(407,`
          `),hu(),kC(408,`
        `),hu(),kC(409,`
      `),hu(),kC(410,`
    `),hu(),kC(411,`
  `),hu(),kC(412,`
`),hu()),m&2&&(pw(40),xm(`routerLink`,zC(39,l)),pw(6),xm(`routerLink`,zC(40,l)),pw(6),xm(`routerLink`,zC(41,l)),pw(6),xm(`routerLink`,zC(42,l)),pw(6),xm(`routerLink`,zC(43,l)),pw(36),xm(`routerLink`,zC(44,l)),pw(7),xm(`routerLink`,zC(45,l)),pw(6),xm(`routerLink`,zC(46,l)),pw(6),xm(`routerLink`,zC(47,l)),pw(6),xm(`routerLink`,zC(48,l)),pw(56),xm(`disabled`,!0),pw(2),xm(`routerLink`,zC(49,l)),pw(5),xm(`active`,!0),pw(2),xm(`routerLink`,zC(50,l)),pw(6),xm(`routerLink`,zC(51,l)),pw(6),xm(`routerLink`,zC(52,l)),pw(6),xm(`routerLink`,zC(53,l)),pw(40),xm(`routerLink`,zC(54,l)),pw(6),xm(`routerLink`,zC(55,l)),pw(6),xm(`routerLink`,zC(56,l)),pw(6),xm(`routerLink`,zC(57,l)),pw(6),xm(`routerLink`,zC(58,l)),pw(12),xm(`routerLink`,zC(59,l)),pw(6),xm(`routerLink`,zC(60,l)),pw(6),xm(`routerLink`,zC(61,l)),pw(6),xm(`routerLink`,zC(62,l)),pw(6),xm(`routerLink`,zC(63,l)),pw(34),xm(`disabled`,!0),pw(2),xm(`routerLink`,zC(64,l)),pw(6),xm(`routerLink`,zC(65,l)),pw(6),xm(`routerLink`,zC(66,l)),pw(6),xm(`routerLink`,zC(67,l)),pw(6),xm(`routerLink`,zC(68,l)),pw(10),xm(`disabled`,!0),pw(2),xm(`routerLink`,zC(69,l)),pw(6),xm(`routerLink`,zC(70,l)),pw(6),xm(`routerLink`,zC(71,l)),pw(6),xm(`routerLink`,zC(72,l)),pw(6),xm(`routerLink`,zC(73,l)))},dependencies:[X2,T1,Io,i1,xo,$,IV,wV,ah,fi,c],encapsulation:2})}};export{f as PaginationsComponent};