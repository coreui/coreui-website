import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{$t as S,Mt as Oe,Rn as _le,Wi as vL,Zr as mE,_ as DU,ct as L,i as A,k as F,kn as Za,ln as UU,pa as ye,pn as Vle,t as $,vn as Xa,vr as gE,x as E$1}from"./main-LBLQAUVY.js";var _=class x{constructor(){this.fruits=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`}];this.teams=[{value:`design`,label:`Design`},{value:`development`,label:`Development`},{value:`marketing`,label:`Marketing`},{value:`sales`,label:`Sales`}];this.sizes=[{value:`small`,label:`Small`},{value:`medium`,label:`Medium`},{value:`large`,label:`Large`}];this.selectedTeams=E$1([`development`,`sales`]);this.selectedSize=E$1([`small`]);this.selectedDepartments=E$1([`development`,`sales`]);this.filters=E$1([`Filter one`,`Filter two`,{value:`filter-three`,label:`Filter three`,disabled:!0}])}static{this.ɵfac=function(p){return new(p||x)}}static{this.ɵcmp=A({type:x,selectors:[[`app-chip-set`]],decls:146,vars:8,consts:[[`xs`,`12`],[`href`,`components/chip-set`,`title`,`Chip Set`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip-set#basic-chip-set`],[`aria-label`,`Fruits`,3,`chips`],[`href`,`components/chip-set#selectable-chips`],[`aria-label`,`Teams`,`selectable`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#single-selection`],[`aria-label`,`Size`,`selectable`,``,`selectionMode`,`single`,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#filter-chips`],[`aria-label`,`Departments`,`filter`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#removable-chips`],[`aria-label`,`Removable filters`,`removable`,``,3,`chipsChange`,`chips`]],template:function(p,i){p&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular Chip Set`),L(),ye(12,` `),F(13,`small`),ye(14,`Basic chip set`),L(),ye(15,`
      `),L(),ye(16,`
      `),F(17,`c-card-body`),ye(18,`
        `),F(19,`p`,3),ye(20,`
          Group multiple chips inside `),F(21,`code`),ye(22,`c-chip-set`),L(),ye(23,` and pass them through the
          `),F(24,`code`),ye(25,`chips`),L(),ye(26,` input. Once the chips are selectable or removable, the set gives them a
          single tab stop with arrow-key navigation.
        `),L(),ye(27,`
        `),F(28,`app-docs-example`,4),ye(29,`
          `),Oe(30,`c-chip-set`,5),ye(31,`
        `),L(),ye(32,`
      `),L(),ye(33,`
    `),L(),ye(34,`

    `),F(35,`c-card`,2),ye(36,`
      `),F(37,`c-card-header`),ye(38,`
        `),F(39,`strong`),ye(40,`Angular Chip Set`),L(),ye(41,` `),F(42,`small`),ye(43,`Selectable chips`),L(),ye(44,`
      `),L(),ye(45,`
      `),F(46,`c-card-body`),ye(47,`
        `),F(48,`p`,3),ye(49,`
          Set `),F(50,`code`),ye(51,`selectable`),L(),ye(52,` on `),F(53,`code`),ye(54,`c-chip-set`),L(),ye(55,` to make every chip in the set
          selectable. With the default `),F(56,`code`),ye(57,`selectionMode`),L(),ye(58,` of `),F(59,`code`),ye(60,`"multiple"`),L(),ye(61,`, any
          number of chips can be active at once \u2014 useful for filters.
        `),L(),ye(62,`
        `),F(63,`app-docs-example`,6),ye(64,`
          `),F(65,`c-chip-set`,7),mE(`selectedChange`,function(l){return vL(i.selectedTeams,l)||(i.selectedTeams=l),l}),L(),ye(66,`
        `),L(),ye(67,`
        `),F(68,`p`,3),ye(69,`
          Use `),F(70,`code`),ye(71,`selectionMode="single"`),L(),ye(72,` to allow only one selected chip at a time \u2014
          selecting a chip deselects its siblings. This is useful for choice chips.
        `),L(),ye(73,`
        `),F(74,`app-docs-example`,8),ye(75,`
          `),F(76,`c-chip-set`,9),mE(`selectedChange`,function(l){return vL(i.selectedSize,l)||(i.selectedSize=l),l}),L(),ye(77,`
        `),L(),ye(78,`
      `),L(),ye(79,`
    `),L(),ye(80,`
  `),L(),ye(81,`

  `),F(82,`c-col`,0),ye(83,`
    `),F(84,`c-card`,2),ye(85,`
      `),F(86,`c-card-header`),ye(87,`
        `),F(88,`strong`),ye(89,`Angular Chip Set`),L(),ye(90,` `),F(91,`small`),ye(92,`Filter chips`),L(),ye(93,`
      `),L(),ye(94,`
      `),F(95,`c-card-body`),ye(96,`
        `),F(97,`p`,3),ye(98,`
          Add `),F(99,`code`),ye(100,`filter`),L(),ye(101,` to turn the chips into filter chips. A check icon is shown on each
          selected chip and removed when it is deselected. `),F(102,`code`),ye(103,`filter`),L(),ye(104,` implies
          `),F(105,`code`),ye(106,`selectable`),L(),ye(107,`, so you don't need to set both.
        `),L(),ye(108,`
        `),F(109,`app-docs-example`,10),ye(110,`
          `),F(111,`c-chip-set`,11),mE(`selectedChange`,function(l){return vL(i.selectedDepartments,l)||(i.selectedDepartments=l),l}),L(),ye(112,`
        `),L(),ye(113,`
      `),L(),ye(114,`
    `),L(),ye(115,`

    `),F(116,`c-card`,2),ye(117,`
      `),F(118,`c-card-header`),ye(119,`
        `),F(120,`strong`),ye(121,`Angular Chip Set`),L(),ye(122,` `),F(123,`small`),ye(124,`Removable chips`),L(),ye(125,`
      `),L(),ye(126,`
      `),F(127,`c-card-body`),ye(128,`
        `),F(129,`p`,3),ye(130,`
          Set `),F(131,`code`),ye(132,`removable`),L(),ye(133,` to add a remove button to every chip. When a chip is removed,
          focus moves to a neighboring chip. Bind `),F(134,`code`),ye(135,`[(chips)]`),L(),ye(136,` to let the chip set remove
          chips from your list.
        `),L(),ye(137,`
        `),F(138,`app-docs-example`,12),ye(139,`
          `),F(140,`c-chip-set`,13),mE(`chipsChange`,function(l){return vL(i.filters,l)||(i.filters=l),l}),L(),ye(141,`
        `),L(),ye(142,`
      `),L(),ye(143,`
    `),L(),ye(144,`
  `),L(),ye(145,`
`),L()),p&2&&(S(30),$(`chips`,i.fruits),S(35),$(`chips`,i.teams),gE(`selected`,i.selectedTeams),S(11),$(`chips`,i.sizes),gE(`selected`,i.selectedSize),S(35),$(`chips`,i.teams),gE(`selected`,i.selectedDepartments),S(29),gE(`chips`,i.filters))},dependencies:[Vle,UU,Za,DU,Xa,E,c,_le],encapsulation:2})}};export{_ as AppChipSetComponent};