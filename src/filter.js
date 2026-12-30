import leoProfanity from 'leo-profanity'

leoProfanity.add(leoProfanity.getDictionary('ru'))

export default function filter(text) {
  return leoProfanity.clean(text)
}
