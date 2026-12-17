import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{$n as dE,Cn as Za,E as Ele,Hi as uE,Lr as kU,Ot as P,Ui as uL,a as A,dn as Xa,h as Ce,l as B,na as w,nr as dle,t as $,vi as pU,w as E$1,zt as Re}from"./main-ZNGSRLVT.js";var _=class x{constructor(){this.fruits=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`}];this.teams=[{value:`design`,label:`Design`},{value:`development`,label:`Development`},{value:`marketing`,label:`Marketing`},{value:`sales`,label:`Sales`}];this.sizes=[{value:`small`,label:`Small`},{value:`medium`,label:`Medium`},{value:`large`,label:`Large`}];this.selectedTeams=E$1([`development`,`sales`]);this.selectedSize=E$1([`small`]);this.selectedDepartments=E$1([`development`,`sales`]);this.filters=E$1([`Filter one`,`Filter two`,{value:`filter-three`,label:`Filter three`,disabled:!0}])}static{this.ɵfac=function(p){return new(p||x)}}static{this.ɵcmp=A({type:x,selectors:[[`app-chip-set`]],decls:146,vars:8,consts:[[`xs`,`12`],[`href`,`components/chip-set`,`title`,`Chip Set`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip-set#basic-chip-set`],[`aria-label`,`Fruits`,3,`chips`],[`href`,`components/chip-set#selectable-chips`],[`aria-label`,`Teams`,`selectable`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#single-selection`],[`aria-label`,`Size`,`selectable`,``,`selectionMode`,`single`,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#filter-chips`],[`aria-label`,`Departments`,`filter`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#removable-chips`],[`aria-label`,`Removable filters`,`removable`,``,3,`chipsChange`,`chips`]],template:function(p,i){p&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Chip Set`),B(),Ce(12,` `),P(13,`small`),Ce(14,`Basic chip set`),B(),Ce(15,`
      `),B(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          Group multiple chips inside `),P(21,`code`),Ce(22,`c-chip-set`),B(),Ce(23,` and pass them through the
          `),P(24,`code`),Ce(25,`chips`),B(),Ce(26,` input. Once the chips are selectable or removable, the set gives them a
          single tab stop with arrow-key navigation.
        `),B(),Ce(27,`
        `),P(28,`app-docs-example`,4),Ce(29,`
          `),Re(30,`c-chip-set`,5),Ce(31,`
        `),B(),Ce(32,`
      `),B(),Ce(33,`
    `),B(),Ce(34,`

    `),P(35,`c-card`,2),Ce(36,`
      `),P(37,`c-card-header`),Ce(38,`
        `),P(39,`strong`),Ce(40,`Angular Chip Set`),B(),Ce(41,` `),P(42,`small`),Ce(43,`Selectable chips`),B(),Ce(44,`
      `),B(),Ce(45,`
      `),P(46,`c-card-body`),Ce(47,`
        `),P(48,`p`,3),Ce(49,`
          Set `),P(50,`code`),Ce(51,`selectable`),B(),Ce(52,` on `),P(53,`code`),Ce(54,`c-chip-set`),B(),Ce(55,` to make every chip in the set
          selectable. With the default `),P(56,`code`),Ce(57,`selectionMode`),B(),Ce(58,` of `),P(59,`code`),Ce(60,`"multiple"`),B(),Ce(61,`, any
          number of chips can be active at once \u2014 useful for filters.
        `),B(),Ce(62,`
        `),P(63,`app-docs-example`,6),Ce(64,`
          `),P(65,`c-chip-set`,7),dE(`selectedChange`,function(l){return uL(i.selectedTeams,l)||(i.selectedTeams=l),l}),B(),Ce(66,`
        `),B(),Ce(67,`
        `),P(68,`p`,3),Ce(69,`
          Use `),P(70,`code`),Ce(71,`selectionMode="single"`),B(),Ce(72,` to allow only one selected chip at a time \u2014
          selecting a chip deselects its siblings. This is useful for choice chips.
        `),B(),Ce(73,`
        `),P(74,`app-docs-example`,8),Ce(75,`
          `),P(76,`c-chip-set`,9),dE(`selectedChange`,function(l){return uL(i.selectedSize,l)||(i.selectedSize=l),l}),B(),Ce(77,`
        `),B(),Ce(78,`
      `),B(),Ce(79,`
    `),B(),Ce(80,`
  `),B(),Ce(81,`

  `),P(82,`c-col`,0),Ce(83,`
    `),P(84,`c-card`,2),Ce(85,`
      `),P(86,`c-card-header`),Ce(87,`
        `),P(88,`strong`),Ce(89,`Angular Chip Set`),B(),Ce(90,` `),P(91,`small`),Ce(92,`Filter chips`),B(),Ce(93,`
      `),B(),Ce(94,`
      `),P(95,`c-card-body`),Ce(96,`
        `),P(97,`p`,3),Ce(98,`
          Add `),P(99,`code`),Ce(100,`filter`),B(),Ce(101,` to turn the chips into filter chips. A check icon is shown on each
          selected chip and removed when it is deselected. `),P(102,`code`),Ce(103,`filter`),B(),Ce(104,` implies
          `),P(105,`code`),Ce(106,`selectable`),B(),Ce(107,`, so you don't need to set both.
        `),B(),Ce(108,`
        `),P(109,`app-docs-example`,10),Ce(110,`
          `),P(111,`c-chip-set`,11),dE(`selectedChange`,function(l){return uL(i.selectedDepartments,l)||(i.selectedDepartments=l),l}),B(),Ce(112,`
        `),B(),Ce(113,`
      `),B(),Ce(114,`
    `),B(),Ce(115,`

    `),P(116,`c-card`,2),Ce(117,`
      `),P(118,`c-card-header`),Ce(119,`
        `),P(120,`strong`),Ce(121,`Angular Chip Set`),B(),Ce(122,` `),P(123,`small`),Ce(124,`Removable chips`),B(),Ce(125,`
      `),B(),Ce(126,`
      `),P(127,`c-card-body`),Ce(128,`
        `),P(129,`p`,3),Ce(130,`
          Set `),P(131,`code`),Ce(132,`removable`),B(),Ce(133,` to add a remove button to every chip. When a chip is removed,
          focus moves to a neighboring chip. Bind `),P(134,`code`),Ce(135,`[(chips)]`),B(),Ce(136,` to let the chip set remove
          chips from your list.
        `),B(),Ce(137,`
        `),P(138,`app-docs-example`,12),Ce(139,`
          `),P(140,`c-chip-set`,13),dE(`chipsChange`,function(l){return uL(i.filters,l)||(i.filters=l),l}),B(),Ce(141,`
        `),B(),Ce(142,`
      `),B(),Ce(143,`
    `),B(),Ce(144,`
  `),B(),Ce(145,`
`),B()),p&2&&(w(30),$(`chips`,i.fruits),w(35),$(`chips`,i.teams),uE(`selected`,i.selectedTeams),w(11),$(`chips`,i.sizes),uE(`selected`,i.selectedSize),w(35),$(`chips`,i.teams),uE(`selected`,i.selectedDepartments),w(29),uE(`chips`,i.filters))},dependencies:[Ele,kU,Za,pU,Xa,E,c,dle],encapsulation:2})}};export{_ as AppChipSetComponent};