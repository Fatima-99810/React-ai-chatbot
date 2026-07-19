export function checkheading(str){
    return /^(\*)(\*)(.*)\*$/.test(str)
}
export function replaceheadingstarts(str){
    return str.replace(/^(\*)(\*)|(\*)$/g,'')
}