import"./chunk-BZWquFZV.js";import"./chunk-DE4RsJl4.js";import{t as $}from"./chunk-CABQj6r9.js";import{t as c}from"./chunk-D3SmajYK.js";import{Ai as Mm,Eo as xC,F as I1,Ia as hu,Mi as Nm,Pi as Nt,Ri as Pb,Wa as kC,Ya as lw,_a as ay,bt as U2,c as A2,ir as t1,qa as ls,vr as xo,yo as sy,z as Io}from"./main-E24DCJEZ.js";var _=class x{constructor(){this.fruits=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`}];this.teams=[{value:`design`,label:`Design`},{value:`development`,label:`Development`},{value:`marketing`,label:`Marketing`},{value:`sales`,label:`Sales`}];this.sizes=[{value:`small`,label:`Small`},{value:`medium`,label:`Medium`},{value:`large`,label:`Large`}];this.selectedTeams=Nt([`development`,`sales`]);this.selectedSize=Nt([`small`]);this.selectedDepartments=Nt([`development`,`sales`]);this.filters=Nt([`Filter one`,`Filter two`,{value:`filter-three`,label:`Filter three`,disabled:!0}])}static{this.ɵfac=function(p){return new(p||x)}}static{this.ɵcmp=Pb({type:x,selectors:[[`app-chip-set`]],decls:146,vars:8,consts:[[`xs`,`12`],[`href`,`components/chip-set`,`title`,`Chip Set`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip-set#basic-chip-set`],[`aria-label`,`Fruits`,3,`chips`],[`href`,`components/chip-set#selectable-chips`],[`aria-label`,`Teams`,`selectable`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#single-selection`],[`aria-label`,`Size`,`selectable`,``,`selectionMode`,`single`,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#filter-chips`],[`aria-label`,`Departments`,`filter`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#removable-chips`],[`aria-label`,`Removable filters`,`removable`,``,3,`chipsChange`,`chips`]],template:function(p,i){p&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Chip Set`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Basic chip set`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,3),xC(20,`
          Group multiple chips inside `),ls(21,`code`),xC(22,`c-chip-set`),hu(),xC(23,` and pass them through the
          `),ls(24,`code`),xC(25,`chips`),hu(),xC(26,` input. Once the chips are selectable or removable, the set gives them a
          single tab stop with arrow-key navigation.
        `),hu(),xC(27,`
        `),ls(28,`app-docs-example`,4),xC(29,`
          `),Nm(30,`c-chip-set`,5),xC(31,`
        `),hu(),xC(32,`
      `),hu(),xC(33,`
    `),hu(),xC(34,`

    `),ls(35,`c-card`,2),xC(36,`
      `),ls(37,`c-card-header`),xC(38,`
        `),ls(39,`strong`),xC(40,`Angular Chip Set`),hu(),xC(41,` `),ls(42,`small`),xC(43,`Selectable chips`),hu(),xC(44,`
      `),hu(),xC(45,`
      `),ls(46,`c-card-body`),xC(47,`
        `),ls(48,`p`,3),xC(49,`
          Set `),ls(50,`code`),xC(51,`selectable`),hu(),xC(52,` on `),ls(53,`code`),xC(54,`c-chip-set`),hu(),xC(55,` to make every chip in the set
          selectable. With the default `),ls(56,`code`),xC(57,`selectionMode`),hu(),xC(58,` of `),ls(59,`code`),xC(60,`"multiple"`),hu(),xC(61,`, any
          number of chips can be active at once \u2014 useful for filters.
        `),hu(),xC(62,`
        `),ls(63,`app-docs-example`,6),xC(64,`
          `),ls(65,`c-chip-set`,7),ay(`selectedChange`,function(l){return kC(i.selectedTeams,l)||(i.selectedTeams=l),l}),hu(),xC(66,`
        `),hu(),xC(67,`
        `),ls(68,`p`,3),xC(69,`
          Use `),ls(70,`code`),xC(71,`selectionMode="single"`),hu(),xC(72,` to allow only one selected chip at a time \u2014
          selecting a chip deselects its siblings. This is useful for choice chips.
        `),hu(),xC(73,`
        `),ls(74,`app-docs-example`,8),xC(75,`
          `),ls(76,`c-chip-set`,9),ay(`selectedChange`,function(l){return kC(i.selectedSize,l)||(i.selectedSize=l),l}),hu(),xC(77,`
        `),hu(),xC(78,`
      `),hu(),xC(79,`
    `),hu(),xC(80,`
  `),hu(),xC(81,`

  `),ls(82,`c-col`,0),xC(83,`
    `),ls(84,`c-card`,2),xC(85,`
      `),ls(86,`c-card-header`),xC(87,`
        `),ls(88,`strong`),xC(89,`Angular Chip Set`),hu(),xC(90,` `),ls(91,`small`),xC(92,`Filter chips`),hu(),xC(93,`
      `),hu(),xC(94,`
      `),ls(95,`c-card-body`),xC(96,`
        `),ls(97,`p`,3),xC(98,`
          Add `),ls(99,`code`),xC(100,`filter`),hu(),xC(101,` to turn the chips into filter chips. A check icon is shown on each
          selected chip and removed when it is deselected. `),ls(102,`code`),xC(103,`filter`),hu(),xC(104,` implies
          `),ls(105,`code`),xC(106,`selectable`),hu(),xC(107,`, so you don't need to set both.
        `),hu(),xC(108,`
        `),ls(109,`app-docs-example`,10),xC(110,`
          `),ls(111,`c-chip-set`,11),ay(`selectedChange`,function(l){return kC(i.selectedDepartments,l)||(i.selectedDepartments=l),l}),hu(),xC(112,`
        `),hu(),xC(113,`
      `),hu(),xC(114,`
    `),hu(),xC(115,`

    `),ls(116,`c-card`,2),xC(117,`
      `),ls(118,`c-card-header`),xC(119,`
        `),ls(120,`strong`),xC(121,`Angular Chip Set`),hu(),xC(122,` `),ls(123,`small`),xC(124,`Removable chips`),hu(),xC(125,`
      `),hu(),xC(126,`
      `),ls(127,`c-card-body`),xC(128,`
        `),ls(129,`p`,3),xC(130,`
          Set `),ls(131,`code`),xC(132,`removable`),hu(),xC(133,` to add a remove button to every chip. When a chip is removed,
          focus moves to a neighboring chip. Bind `),ls(134,`code`),xC(135,`[(chips)]`),hu(),xC(136,` to let the chip set remove
          chips from your list.
        `),hu(),xC(137,`
        `),ls(138,`app-docs-example`,12),xC(139,`
          `),ls(140,`c-chip-set`,13),ay(`chipsChange`,function(l){return kC(i.filters,l)||(i.filters=l),l}),hu(),xC(141,`
        `),hu(),xC(142,`
      `),hu(),xC(143,`
    `),hu(),xC(144,`
  `),hu(),xC(145,`
`),hu()),p&2&&(lw(30),Mm(`chips`,i.fruits),lw(35),Mm(`chips`,i.teams),sy(`selected`,i.selectedTeams),lw(11),Mm(`chips`,i.sizes),sy(`selected`,i.selectedSize),lw(35),Mm(`chips`,i.teams),sy(`selected`,i.selectedDepartments),lw(29),sy(`chips`,i.filters))},dependencies:[U2,I1,Io,t1,xo,$,c,A2],encapsulation:2})}};export{_ as AppChipSetComponent};