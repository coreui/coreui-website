import"./chunk-DhNptJ6F.js";import"./chunk-C3iAkShO.js";import{t as $}from"./chunk-CsVfGoJp.js";import{t as c}from"./chunk-CjyHhTsW.js";import{Ai as Mm,Eo as xC,F as I1,Ia as hu,Mi as Nm,Mt as Xu,Pi as Nt,Ri as Pb,Si as IC,Ti as KT,Wa as kC,Xi as UT,Ya as lw,Yi as UC,_a as ay,_o as ry,aa as WT,b as DV,bt as U2,ir as t1,qa as ls,qi as Tf,uo as qT,vo as sm,vr as xo,yo as sy,yr as xt,z as Io}from"./main-733LWNDI.js";var W=()=>[`Very bad`,`Bad`,`Meh`,`Good`,`Very good`];function z(i,d){i&1&&(xC(0,`
                `),Tf(),Nm(1,`svg`,20),xC(2,`
              `))}function N(i,d){i&1&&(xC(0,`
                `),Tf(),Nm(1,`svg`,21),xC(2,`
              `))}function P(i,d){if(i&1&&(xC(0,`
                  `),Tf(),Nm(1,`svg`,23),xC(2,`
                `)),i&2){let m=KT().$implicit;lw(),Mm(`name`,m)}}function H(i,d){if(i&1&&(xC(0,`
                `),sm(1,P,3,1,`ng-template`,22),xC(2,`
              `)),i&2){let m=d.$implicit;lw(),Mm(`cTemplateId`,m)}}function q(i,d){if(i&1&&(xC(0,`
                  `),Tf(),Nm(1,`svg`,23),xC(2,`
                `)),i&2){let m=KT().$index,l=KT();lw(),IC(l.activeClass[m]),Mm(`name`,l.icons[m])}}function L(i,d){if(i&1&&(xC(0,`
                `),sm(1,q,3,3,`ng-template`,22),xC(2,`
              `)),i&2){let m=d.$implicit;lw(),Mm(`cTemplateId`,m)}}var k=class i{constructor(){this.value=Nt(3);this.tooltips=[`Very bad`,`Bad`,`Meh`,`Good`,`Very good`];this.icons=[`cilMoodVeryBad`,`cilMoodBad`,`cilMeh`,`cilMoodGood`,`cilMoodVeryGood`];this.activeIcons=this.icons.map(d=>`active_${d}`);this.activeClass=[`text-dark`,`text-danger`,`text-warning`,`text-info`,`text-success`]}static{this.ɵfac=function(m){return new(m||i)}}static{this.ɵcmp=Pb({type:i,selectors:[[`app-ratings`]],decls:246,vars:17,consts:[[`xs`,`12`],[`href`,`forms/rating/`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[1,`bg-body`,`border`,`rounded`,`p-3`],[3,`value`],[`href`,`forms/rating/#read-only`],[`readonly`,``,3,`value`],[`disabled`,``,3,`value`],[`href`,`forms/rating/#tooltips`],[3,`tooltips`,`value`],[`href`,`forms/rating/#precision`],[`precision`,`0.25`,3,`valueChange`,`value`],[`itemCount`,`20`,3,`value`],[`itemCount`,`3`,3,`value`],[`href`,`forms/rating/#custom-icons`],[`icon`,`iconTemplate`,`activeIcon`,`activeIconTemplate`,3,`value`],[`cTemplateId`,`iconTemplate`],[`cTemplateId`,`activeIconTemplate`],[`highlightOnlySelected`,``,3,`valueChange`,`value`,`activeIcon`,`icon`,`tooltips`],[`cIcon`,``,`name`,`cilHeart`,`size`,`lg`],[`cIcon`,``,`name`,`cilHeart`,`size`,`lg`,1,`text-danger`],[3,`cTemplateId`],[`cIcon`,``,`size`,`xxl`,3,`name`]],template:function(m,l){m&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Rating Component`),hu(),xC(12,`
      `),hu(),xC(13,`
      `),ls(14,`c-card-body`),xC(15,`
        `),ls(16,`p`,3),xC(17,`
          Embed the Rating component in your Angular application like this:
        `),hu(),xC(18,`
        `),ls(19,`app-docs-example`,1),xC(20,`
          `),ls(21,`div`,4),xC(22,`
            `),Nm(23,`c-rating`,5),xC(24,`
          `),hu(),xC(25,`
        `),hu(),xC(26,`
      `),hu(),xC(27,`
    `),hu(),xC(28,`
    `),ls(29,`c-card`,2),xC(30,`
      `),ls(31,`c-card-header`),xC(32,`
        `),ls(33,`strong`),xC(34,`Angular Rating Component`),hu(),xC(35,` `),ls(36,`small`),xC(37,`Readonly`),hu(),xC(38,`
      `),hu(),xC(39,`
      `),ls(40,`c-card-body`),xC(41,`
        `),ls(42,`p`,3),xC(43,`
          Set the Angular Rating component to read-only by adding `),ls(44,`code`),xC(45,`readonly`),hu(),xC(46,` property. This disables interaction, preventing users from changing the displayed rating value.
        `),hu(),xC(47,`
        `),ls(48,`app-docs-example`,6),xC(49,`
          `),ls(50,`div`,4),xC(51,`
            `),Nm(52,`c-rating`,7),xC(53,`
          `),hu(),xC(54,`
        `),hu(),xC(55,`
      `),hu(),xC(56,`
    `),hu(),xC(57,`
    `),ls(58,`c-card`,2),xC(59,`
      `),ls(60,`c-card-header`),xC(61,`
        `),ls(62,`strong`),xC(63,`Angular Rating Component`),hu(),xC(64,` `),ls(65,`small`),xC(66,`Disabled`),hu(),xC(67,`
      `),hu(),xC(68,`
      `),ls(69,`c-card-body`),xC(70,`
        `),ls(71,`p`,3),xC(72,`
          Add the `),ls(73,`code`),xC(74,`disabled`),hu(),xC(75,` boolean property to give it a grayed out appearance, remove pointer events, and prevent focusing.
        `),hu(),xC(76,`
        `),ls(77,`app-docs-example`,6),xC(78,`
          `),ls(79,`div`,4),xC(80,`
            `),Nm(81,`c-rating`,8),xC(82,`
          `),hu(),xC(83,`
        `),hu(),xC(84,`
      `),hu(),xC(85,`
    `),hu(),xC(86,`
    `),ls(87,`c-card`,2),xC(88,`
      `),ls(89,`c-card-header`),xC(90,`
        `),ls(91,`strong`),xC(92,`Angular Rating Component`),hu(),xC(93,` `),ls(94,`small`),xC(95,`Tooltips`),hu(),xC(96,`
      `),hu(),xC(97,`
      `),ls(98,`c-card-body`),xC(99,`
        `),ls(100,`p`,3),xC(101,`
          Enable descriptive text on hover by adding `),ls(102,`code`),xC(103,`tooltips`),hu(),xC(104,` prop. This provides immediate feedback or guidance as the user interacts with the rating items.
        `),hu(),xC(105,`
        `),ls(106,`app-docs-example`,9),xC(107,`
          `),ls(108,`div`,4),xC(109,`
            `),Nm(110,`c-rating`,10),xC(111,`
          `),hu(),xC(112,`
        `),hu(),xC(113,`
        `),ls(114,`p`,3),xC(115,`
          For custom messages, provide an array of labels corresponding to each rating value to enhance the user's understanding of each rating level.
        `),hu(),xC(116,`
        `),ls(117,`app-docs-example`,9),xC(118,`
          `),ls(119,`div`,4),xC(120,`
            `),Nm(121,`c-rating`,10),xC(122,`
          `),hu(),xC(123,`
        `),hu(),xC(124,`
      `),hu(),xC(125,`
    `),hu(),xC(126,`
    `),ls(127,`c-card`,2),xC(128,`
      `),ls(129,`c-card-header`),xC(130,`
        `),ls(131,`strong`),xC(132,`Angular Rating Component`),hu(),xC(133,` `),ls(134,`small`),xC(135,`Precision`),hu(),xC(136,`
      `),hu(),xC(137,`
      `),ls(138,`c-card-body`),xC(139,`
        `),ls(140,`p`,3),xC(141,`
          Adjust the granularity of the Rating component by setting `),ls(142,`code`),xC(143,`precision`),hu(),xC(144,` prop. This attribute allows for fractional ratings, such as quarter values, to provide more precise feedback.
        `),hu(),xC(145,`
        `),ls(146,`app-docs-example`,11),xC(147,`
          `),ls(148,`div`,4),xC(149,`
            `),ls(150,`c-rating`,12),ay(`valueChange`,function(c){return kC(l.value,c)||(l.value=c),c}),hu(),xC(151,`
            `),ls(152,`div`),xC(153),hu(),xC(154,`
          `),hu(),xC(155,`
        `),hu(),xC(156,`
      `),hu(),xC(157,`
    `),hu(),xC(158,`
    `),ls(159,`c-card`,2),xC(160,`
      `),ls(161,`c-card-header`),xC(162,`
        `),ls(163,`strong`),xC(164,`Angular Rating Component`),hu(),xC(165,` `),ls(166,`small`),xC(167,`Number of items`),hu(),xC(168,`
      `),hu(),xC(169,`
      `),ls(170,`c-card-body`),xC(171,`
        `),ls(172,`p`,3),xC(173,`
          Control the total number of rating items displayed by using `),ls(174,`code`),xC(175,`itemCount`),hu(),xC(176,` property. You can create a Angular Rating component with a custom scale, be it larger for detailed assessments or smaller for simplicity. `),hu(),xC(177,`
        `),ls(178,`app-docs-example`,11),xC(179,`
          `),ls(180,`div`,4),xC(181,`
            `),Nm(182,`c-rating`,13),xC(183,`
            `),Nm(184,`br`),xC(185,`
            `),Nm(186,`c-rating`,14),xC(187,`
          `),hu(),xC(188,`
        `),hu(),xC(189,`
      `),hu(),xC(190,`
    `),hu(),xC(191,`
    `),ls(192,`c-card`,2),xC(193,`
      `),ls(194,`c-card-header`),xC(195,`
        `),ls(196,`strong`),xC(197,`Angular Rating Component`),hu(),xC(198,` `),ls(199,`small`),xC(200,`Custom Icons`),hu(),xC(201,`
      `),hu(),xC(202,`
      `),ls(203,`c-card-body`),xC(204,`
        `),ls(205,`p`,3),xC(206,`
          Customize the Angular Rating component with your choice of SVG icons by assigning new values to the `),ls(207,`code`),xC(208,`activeIcon`),hu(),xC(209,` and `),ls(210,`code`),xC(211,`icon`),hu(),xC(212,` properties. This allows for a unique look tailored to the design language of your site or application.
        `),hu(),xC(213,`
        `),ls(214,`app-docs-example`,15),xC(215,`
          `),ls(216,`div`,4),xC(217,`
            `),ls(218,`c-rating`,16),xC(219,`
              `),sm(220,z,3,0,`ng-template`,17),xC(221,`
              `),sm(222,N,3,0,`ng-template`,18),xC(223,`
            `),hu(),xC(224,`
          `),hu(),xC(225,`
        `),hu(),xC(226,`
        `),ls(227,`p`,3),xC(228,`
          For a more dynamic experience, define different icons for each rating value, enhancing the visual feedback:
        `),hu(),xC(229,`
        `),ls(230,`app-docs-example`,15),xC(231,`
          `),ls(232,`div`,4),xC(233,`
            `),ls(234,`c-rating`,19),ay(`valueChange`,function(c){return kC(l.value,c)||(l.value=c),c}),xC(235,`
              `),WT(236,H,3,1,null,null,UT),WT(238,L,3,1,null,null,UT),hu(),xC(240,`
          `),hu(),xC(241,`
        `),hu(),xC(242,`
      `),hu(),xC(243,`
    `),hu(),xC(244,`
  `),hu(),xC(245,`
`),hu()),m&2&&(lw(23),Mm(`value`,3),lw(29),Mm(`value`,3),lw(29),Mm(`value`,3),lw(29),Mm(`tooltips`,!0)(`value`,3),lw(11),Mm(`tooltips`,UC(16,W))(`value`,3),lw(29),sy(`value`,l.value),lw(3),ry(l.value()),lw(29),Mm(`value`,7),lw(4),Mm(`value`,1),lw(32),Mm(`value`,3),lw(16),sy(`value`,l.value),Mm(`activeIcon`,l.activeIcons)(`icon`,l.icons)(`tooltips`,l.tooltips),lw(2),qT(l.icons),lw(2),qT(l.activeIcons))},dependencies:[xo,Io,t1,I1,c,$,U2,DV,xt,Xu],encapsulation:2})}};export{k as RatingsComponent};