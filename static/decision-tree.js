
const decisionTree = {
    id: 'start',
    question: 'Яка основна скарга?',
    type: 'choice',
    options: [
        { text: 'Головний біль', next: 'headache_type' }
    ]
};

const nodes = {
    headache_type: {
        id: 'headache_type',
        question: 'Який характер головного болю?',
        type: 'choice',
        options: [
            { text: 'Пульсуючий, односторонній', next: 'headache_duration', diagnosis: 'migraine' }
        ]
    },
    
    headache_duration: {
        id: 'headache_duration',
        question: 'Як довго триває головний біль?',
        type: 'choice',
        options: [
            { text: 'Менше 4 годин', next: 'additional_symptoms' }
        ]
    },
    
    additional_symptoms: {
        id: 'additional_symptoms',
        question: 'Чи є додаткові симптоми?',
        type: 'multiple',
        options: [
            { text: 'Нудота', value: 'nausea' },
            { text: 'Світлобоязнь', value: 'photophobia' }
        ],
        next: 'result'
    },
    
    result: {
        id: 'result',
        type: 'result'
    }
};


const diagnoses = {
    migraine: {
        name: 'Мігрень',
        severity: 'moderate',
        description: 'Неврологічне захворювання, що характеризується інтенсивними пульсуючими головними болями.',
        recommendations: [
            'Відпочинок у темній, тихій кімнаті',
            'Холодний компрес на чоло',
            'Прийом знеболювальних (парацетамол, ібупрофен)',
            'Уникати тригерів (стрес, певні продукти)',
            'Консультація невролога при частих нападах'
        ],
        urgency: 'medium'
    }
};


function getNode(nodeId) {
    if (nodeId === 'start') {
        return decisionTree;
    }
    return nodes[nodeId];
}


function getDiagnosis(diagnosisId) {
    return diagnoses[diagnosisId] || {
        name: 'Загальна консультація',
        severity: 'mild',
        description: 'На основі ваших симптомів рекомендується консультація лікаря.',
        recommendations: [
            'Зверніться до сімейного лікаря',
            'Опишіть всі симптоми детально',
            'Згадайте про хронічні захворювання',
            'Повідомте про прийом ліків'
        ],
        urgency: 'medium'
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { decisionTree, nodes, diagnoses, getNode, getDiagnosis };
}
