({input}) => {
  if (typeof input !== 'string') throw new TypeError('input');
  return {characters: Array.from(input).length, nonWhitespace: Array.from(input.replace(/\s/g, '')).length, lines: input ? input.split(/\r\n?|\n/).length : 0};
}