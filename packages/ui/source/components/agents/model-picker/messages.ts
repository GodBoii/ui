import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  model: string
  placeholder: string
}

export const messages: Messages<Texts> = {
  ar: { model: 'النموذج', placeholder: 'اختر نموذجًا' },
  de: { model: 'Modell', placeholder: 'Modell auswählen' },
  en: { model: 'Model', placeholder: 'Select a model' },
  es: { model: 'Modelo', placeholder: 'Elige un modelo' },
  fr: { model: 'Modèle', placeholder: 'Choisir un modèle' },
  it: { model: 'Modello', placeholder: 'Scegli un modello' },
  ja: { model: 'モデル', placeholder: 'モデルを選択' },
  ko: { model: '모델', placeholder: '모델 선택' },
  'pt-BR': { model: 'Modelo', placeholder: 'Selecione um modelo' },
  ru: { model: 'Модель', placeholder: 'Выберите модель' },
  'zh-CN': { model: '模型', placeholder: '选择模型' },
}
