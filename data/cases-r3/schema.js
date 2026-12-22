export const caseLanguages=['RU','EN','KZ'];
export function c(id,concept,prompt,options,correct,explanation){
 return {id,concept,prompt,options,correct,explanation};
}
export function localizedCase(record,language){
 const L=caseLanguages.indexOf(language);
 if(L<0)throw new RangeError('Unsupported case language');
 return {id:record.id,concept:record.concept,s:record.prompt[L],a:record.options[L],correct:record.correct,why:record.explanation[L]};
}
