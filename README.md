# Delusion
환경을 만드는 것은 항상 필요할까?

### 너만을 위한 단 하나의 세레나데

html - js 기반 에딧

c 에뮬레이터를 하나의 품 속에

혼종으로 만든다.

그것이 나의 슬럼프를 해결할 계획

### 아이디어 정리

argelement = element 들의 집합

dsl = 객체간 종속성을 표현하는 언어

< key : child / key # \n - child \n - child ( 중첩 허용 ) > 문법 채용

dslt = dsl의 중간 언어

< key : child > 문법만 채용

해석기: element간 종속성을 끊고 dsl에 맞게 element간 종속성을 다시 채움

function( argelement, dsl ) {
    for( ds ...dsl ) { // arg dsl은 리스트 구조
        for( d ...dsl ) { // key : child 단위로 분리
            run( argelement, d ) {
                scan { " ${key} : ${childs}" }
                childs = childs.split;
                for ( ch ...childs ) {
                    key.child_push( ch );
                }
            }
        }
    }
}

이럴듯

