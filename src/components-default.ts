import type {
  Props as USelectProps,
  Emits as USelectEmits,
  Slots as USelectSlots,
} from './USelect.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USelect?: UiloComponentDefault<USelectProps, USelectEmits, USelectSlots>;
  }
}
