import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp, type Component } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import CollapseDemo from '../../examples/CollapseDemo.vue';
import FilterDemo from '../../examples/FilterDemo.vue';
import MultipleDemo from '../../examples/MultipleDemo.vue';
import PlacementDemo from '../../examples/PlacementDemo.vue';

import SelectCoverageDemo from './SelectCoverageDemo.vue';
import SelectPlacementCoverageDemo from './SelectPlacementCoverageDemo.vue';

const demos: Record<string, Component> = {
  basic: BasicDemo,
  collapse: CollapseDemo,
  filter: FilterDemo,
  multiple: MultipleDemo,
  placement: PlacementDemo,
  'placement-lab': SelectPlacementCoverageDemo,
  lab: SelectCoverageDemo,
};

const demo = new URLSearchParams(window.location.search).get('demo');

if (demo) {
  createApp(demos[demo] ?? BasicDemo).mount('#app');
} else {
  createApp(BasicDemo).mount('#app');

  for (const [id, component] of [
    ['filter', FilterDemo],
    ['multiple', MultipleDemo],
  ] as const) {
    const container = document.createElement('div');
    container.id = id;
    document.body.appendChild(container);
    createApp(component).mount(container);
  }
}
