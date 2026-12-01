import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FilterDemo from '../../examples/FilterDemo.vue';
import MultipleDemo from '../../examples/MultipleDemo.vue';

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
