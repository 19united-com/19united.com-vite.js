import { useParams } from 'react-router-dom'
import bn from '../assets/content/bn.json'
import en from '../assets/content/en.json'

// URL থেকে ভাষা আর সেই ভাষার লেখা দেয়
export default function useSite() {
  const { lang: code } = useParams()
  const lang = code === 'en' ? 'en' : 'bn'
  return { lang, c: lang === 'en' ? en : bn }
}
