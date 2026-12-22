import"./chunk-BLYbLwej.js";import"./chunk-BImsvJ1C.js";import{t as $}from"./chunk-z304_Xei.js";import{t as c}from"./chunk-ChDGb1n8.js";import{Fa as hu,Ga as lm,Gi as TC,Ka as ly,Mo as zC,Mt as X2,Ni as QT,No as zT,On as kV,Ra as jC,Sn as i1,Va as kC,Wi as St,_o as sy,dn as ep,io as pw,ko as xm,ni as Am,oa as ZT,qi as Tf,vo as tC,vr as xo,vt as T1,wo as uy,xa as cs,yi as Hb,yr as xt,z as Io}from"./main-QWHBDWMN.js";var W=()=>[`Very bad`,`Bad`,`Meh`,`Good`,`Very good`];function z(i,d){i&1&&(kC(0,`
                `),Tf(),Am(1,`svg`,20),kC(2,`
              `))}function N(i,d){i&1&&(kC(0,`
                `),Tf(),Am(1,`svg`,21),kC(2,`
              `))}function P(i,d){if(i&1&&(kC(0,`
                  `),Tf(),Am(1,`svg`,23),kC(2,`
                `)),i&2){let m=tC().$implicit;pw(),xm(`name`,m)}}function H(i,d){if(i&1&&(kC(0,`
                `),lm(1,P,3,1,`ng-template`,22),kC(2,`
              `)),i&2){let m=d.$implicit;pw(),xm(`cTemplateId`,m)}}function q(i,d){if(i&1&&(kC(0,`
                  `),Tf(),Am(1,`svg`,23),kC(2,`
                `)),i&2){let m=tC().$index,l=tC();pw(),TC(l.activeClass[m]),xm(`name`,l.icons[m])}}function L(i,d){if(i&1&&(kC(0,`
                `),lm(1,q,3,3,`ng-template`,22),kC(2,`
              `)),i&2){let m=d.$implicit;pw(),xm(`cTemplateId`,m)}}var k=class i{constructor(){this.value=St(3);this.tooltips=[`Very bad`,`Bad`,`Meh`,`Good`,`Very good`];this.icons=[`cilMoodVeryBad`,`cilMoodBad`,`cilMeh`,`cilMoodGood`,`cilMoodVeryGood`];this.activeIcons=this.icons.map(d=>`active_${d}`);this.activeClass=[`text-dark`,`text-danger`,`text-warning`,`text-info`,`text-success`]}static{this.ɵfac=function(m){return new(m||i)}}static{this.ɵcmp=Hb({type:i,selectors:[[`app-ratings`]],decls:246,vars:17,consts:[[`xs`,`12`],[`href`,`forms/rating/`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[1,`bg-body`,`border`,`rounded`,`p-3`],[3,`value`],[`href`,`forms/rating/#read-only`],[`readonly`,``,3,`value`],[`disabled`,``,3,`value`],[`href`,`forms/rating/#tooltips`],[3,`tooltips`,`value`],[`href`,`forms/rating/#precision`],[`precision`,`0.25`,3,`valueChange`,`value`],[`itemCount`,`20`,3,`value`],[`itemCount`,`3`,3,`value`],[`href`,`forms/rating/#custom-icons`],[`icon`,`iconTemplate`,`activeIcon`,`activeIconTemplate`,3,`value`],[`cTemplateId`,`iconTemplate`],[`cTemplateId`,`activeIconTemplate`],[`highlightOnlySelected`,``,3,`valueChange`,`value`,`activeIcon`,`icon`,`tooltips`],[`cIcon`,``,`name`,`cilHeart`,`size`,`lg`],[`cIcon`,``,`name`,`cilHeart`,`size`,`lg`,1,`text-danger`],[3,`cTemplateId`],[`cIcon`,``,`size`,`xxl`,3,`name`]],template:function(m,l){m&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Rating Component`),hu(),kC(12,`
      `),hu(),kC(13,`
      `),cs(14,`c-card-body`),kC(15,`
        `),cs(16,`p`,3),kC(17,`
          Embed the Rating component in your Angular application like this:
        `),hu(),kC(18,`
        `),cs(19,`app-docs-example`,1),kC(20,`
          `),cs(21,`div`,4),kC(22,`
            `),Am(23,`c-rating`,5),kC(24,`
          `),hu(),kC(25,`
        `),hu(),kC(26,`
      `),hu(),kC(27,`
    `),hu(),kC(28,`
    `),cs(29,`c-card`,2),kC(30,`
      `),cs(31,`c-card-header`),kC(32,`
        `),cs(33,`strong`),kC(34,`Angular Rating Component`),hu(),kC(35,` `),cs(36,`small`),kC(37,`Readonly`),hu(),kC(38,`
      `),hu(),kC(39,`
      `),cs(40,`c-card-body`),kC(41,`
        `),cs(42,`p`,3),kC(43,`
          Set the Angular Rating component to read-only by adding `),cs(44,`code`),kC(45,`readonly`),hu(),kC(46,` property. This disables interaction, preventing users from changing the displayed rating value.
        `),hu(),kC(47,`
        `),cs(48,`app-docs-example`,6),kC(49,`
          `),cs(50,`div`,4),kC(51,`
            `),Am(52,`c-rating`,7),kC(53,`
          `),hu(),kC(54,`
        `),hu(),kC(55,`
      `),hu(),kC(56,`
    `),hu(),kC(57,`
    `),cs(58,`c-card`,2),kC(59,`
      `),cs(60,`c-card-header`),kC(61,`
        `),cs(62,`strong`),kC(63,`Angular Rating Component`),hu(),kC(64,` `),cs(65,`small`),kC(66,`Disabled`),hu(),kC(67,`
      `),hu(),kC(68,`
      `),cs(69,`c-card-body`),kC(70,`
        `),cs(71,`p`,3),kC(72,`
          Add the `),cs(73,`code`),kC(74,`disabled`),hu(),kC(75,` boolean property to give it a grayed out appearance, remove pointer events, and prevent focusing.
        `),hu(),kC(76,`
        `),cs(77,`app-docs-example`,6),kC(78,`
          `),cs(79,`div`,4),kC(80,`
            `),Am(81,`c-rating`,8),kC(82,`
          `),hu(),kC(83,`
        `),hu(),kC(84,`
      `),hu(),kC(85,`
    `),hu(),kC(86,`
    `),cs(87,`c-card`,2),kC(88,`
      `),cs(89,`c-card-header`),kC(90,`
        `),cs(91,`strong`),kC(92,`Angular Rating Component`),hu(),kC(93,` `),cs(94,`small`),kC(95,`Tooltips`),hu(),kC(96,`
      `),hu(),kC(97,`
      `),cs(98,`c-card-body`),kC(99,`
        `),cs(100,`p`,3),kC(101,`
          Enable descriptive text on hover by adding `),cs(102,`code`),kC(103,`tooltips`),hu(),kC(104,` prop. This provides immediate feedback or guidance as the user interacts with the rating items.
        `),hu(),kC(105,`
        `),cs(106,`app-docs-example`,9),kC(107,`
          `),cs(108,`div`,4),kC(109,`
            `),Am(110,`c-rating`,10),kC(111,`
          `),hu(),kC(112,`
        `),hu(),kC(113,`
        `),cs(114,`p`,3),kC(115,`
          For custom messages, provide an array of labels corresponding to each rating value to enhance the user's understanding of each rating level.
        `),hu(),kC(116,`
        `),cs(117,`app-docs-example`,9),kC(118,`
          `),cs(119,`div`,4),kC(120,`
            `),Am(121,`c-rating`,10),kC(122,`
          `),hu(),kC(123,`
        `),hu(),kC(124,`
      `),hu(),kC(125,`
    `),hu(),kC(126,`
    `),cs(127,`c-card`,2),kC(128,`
      `),cs(129,`c-card-header`),kC(130,`
        `),cs(131,`strong`),kC(132,`Angular Rating Component`),hu(),kC(133,` `),cs(134,`small`),kC(135,`Precision`),hu(),kC(136,`
      `),hu(),kC(137,`
      `),cs(138,`c-card-body`),kC(139,`
        `),cs(140,`p`,3),kC(141,`
          Adjust the granularity of the Rating component by setting `),cs(142,`code`),kC(143,`precision`),hu(),kC(144,` prop. This attribute allows for fractional ratings, such as quarter values, to provide more precise feedback.
        `),hu(),kC(145,`
        `),cs(146,`app-docs-example`,11),kC(147,`
          `),cs(148,`div`,4),kC(149,`
            `),cs(150,`c-rating`,12),uy(`valueChange`,function(c){return jC(l.value,c)||(l.value=c),c}),hu(),kC(151,`
            `),cs(152,`div`),kC(153),hu(),kC(154,`
          `),hu(),kC(155,`
        `),hu(),kC(156,`
      `),hu(),kC(157,`
    `),hu(),kC(158,`
    `),cs(159,`c-card`,2),kC(160,`
      `),cs(161,`c-card-header`),kC(162,`
        `),cs(163,`strong`),kC(164,`Angular Rating Component`),hu(),kC(165,` `),cs(166,`small`),kC(167,`Number of items`),hu(),kC(168,`
      `),hu(),kC(169,`
      `),cs(170,`c-card-body`),kC(171,`
        `),cs(172,`p`,3),kC(173,`
          Control the total number of rating items displayed by using `),cs(174,`code`),kC(175,`itemCount`),hu(),kC(176,` property. You can create a Angular Rating component with a custom scale, be it larger for detailed assessments or smaller for simplicity. `),hu(),kC(177,`
        `),cs(178,`app-docs-example`,11),kC(179,`
          `),cs(180,`div`,4),kC(181,`
            `),Am(182,`c-rating`,13),kC(183,`
            `),Am(184,`br`),kC(185,`
            `),Am(186,`c-rating`,14),kC(187,`
          `),hu(),kC(188,`
        `),hu(),kC(189,`
      `),hu(),kC(190,`
    `),hu(),kC(191,`
    `),cs(192,`c-card`,2),kC(193,`
      `),cs(194,`c-card-header`),kC(195,`
        `),cs(196,`strong`),kC(197,`Angular Rating Component`),hu(),kC(198,` `),cs(199,`small`),kC(200,`Custom Icons`),hu(),kC(201,`
      `),hu(),kC(202,`
      `),cs(203,`c-card-body`),kC(204,`
        `),cs(205,`p`,3),kC(206,`
          Customize the Angular Rating component with your choice of SVG icons by assigning new values to the `),cs(207,`code`),kC(208,`activeIcon`),hu(),kC(209,` and `),cs(210,`code`),kC(211,`icon`),hu(),kC(212,` properties. This allows for a unique look tailored to the design language of your site or application.
        `),hu(),kC(213,`
        `),cs(214,`app-docs-example`,15),kC(215,`
          `),cs(216,`div`,4),kC(217,`
            `),cs(218,`c-rating`,16),kC(219,`
              `),lm(220,z,3,0,`ng-template`,17),kC(221,`
              `),lm(222,N,3,0,`ng-template`,18),kC(223,`
            `),hu(),kC(224,`
          `),hu(),kC(225,`
        `),hu(),kC(226,`
        `),cs(227,`p`,3),kC(228,`
          For a more dynamic experience, define different icons for each rating value, enhancing the visual feedback:
        `),hu(),kC(229,`
        `),cs(230,`app-docs-example`,15),kC(231,`
          `),cs(232,`div`,4),kC(233,`
            `),cs(234,`c-rating`,19),uy(`valueChange`,function(c){return jC(l.value,c)||(l.value=c),c}),kC(235,`
              `),QT(236,H,3,1,null,null,zT),QT(238,L,3,1,null,null,zT),hu(),kC(240,`
          `),hu(),kC(241,`
        `),hu(),kC(242,`
      `),hu(),kC(243,`
    `),hu(),kC(244,`
  `),hu(),kC(245,`
`),hu()),m&2&&(pw(23),xm(`value`,3),pw(29),xm(`value`,3),pw(29),xm(`value`,3),pw(29),xm(`tooltips`,!0)(`value`,3),pw(11),xm(`tooltips`,zC(16,W))(`value`,3),pw(29),ly(`value`,l.value),pw(3),sy(l.value()),pw(29),xm(`value`,7),pw(4),xm(`value`,1),pw(32),xm(`value`,3),pw(16),ly(`value`,l.value),xm(`activeIcon`,l.activeIcons)(`icon`,l.icons)(`tooltips`,l.tooltips),pw(2),ZT(l.icons),pw(2),ZT(l.activeIcons))},dependencies:[xo,Io,i1,T1,c,$,X2,kV,xt,ep],encapsulation:2})}};export{k as RatingsComponent};