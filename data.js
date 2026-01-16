const rawTriples = [
    // JangGeum
    { s: 'ex:JangGeum', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:JangGeum', p: 'foaf:name', o: '"장금"' },
    { s: 'ex:JangGeum', p: 'ex:role', o: 'ex:KitchenLady' },
    { s: 'ex:JangGeum', p: 'ex:laterRole', o: 'ex:Physician' },
    { s: 'ex:JangGeum', p: 'ex:mentor', o: 'ex:HanSanggung' },
    { s: 'ex:JangGeum', p: 'ex:mentor', o: 'ex:JangDeok' },
    { s: 'ex:JangGeum', p: 'ex:rival', o: 'ex:GeumYoung' },
    { s: 'ex:JangGeum', p: 'ex:serves', o: 'ex:JoseonKing' },

    // HanSanggung
    { s: 'ex:HanSanggung', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:HanSanggung', p: 'foaf:name', o: '"한상궁"' },
    { s: 'ex:HanSanggung', p: 'ex:role', o: 'ex:HeadKitchenLady' },
    { s: 'ex:HanSanggung', p: 'ex:mentorOf', o: 'ex:JangGeum' },

    // JeongSanggung
    { s: 'ex:JeongSanggung', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:JeongSanggung', p: 'foaf:name', o: '"정상궁"' },
    { s: 'ex:JeongSanggung', p: 'ex:role', o: 'ex:RoyalKitchenLady' },
    { s: 'ex:JeongSanggung', p: 'ex:allyOf', o: 'ex:JangGeum' },

    // ChoiSanggung
    { s: 'ex:ChoiSanggung', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:ChoiSanggung', p: 'foaf:name', o: '"최상궁"' },
    { s: 'ex:ChoiSanggung', p: 'ex:role', o: 'ex:HeadKitchenLady' },
    { s: 'ex:ChoiSanggung', p: 'ex:antagonistOf', o: 'ex:JangGeum' },

    // GeumYoung
    { s: 'ex:GeumYoung', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:GeumYoung', p: 'foaf:name', o: '"금영"' },
    { s: 'ex:GeumYoung', p: 'ex:role', o: 'ex:KitchenLady' },
    { s: 'ex:GeumYoung', p: 'ex:rivalOf', o: 'ex:JangGeum' },
    { s: 'ex:GeumYoung', p: 'ex:trainedBy', o: 'ex:ChoiSanggung' },

    // JoseonKing
    { s: 'ex:JoseonKing', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:JoseonKing', p: 'foaf:name', o: '"조선의 왕"' },

    // JangDeok
    { s: 'ex:JangDeok', p: 'rdf:type', o: 'foaf:Person' },
    { s: 'ex:JangDeok', p: 'foaf:name', o: '"장덕"' },
    { s: 'ex:JangDeok', p: 'ex:role', o: 'ex:Physician' },
    { s: 'ex:JangDeok', p: 'ex:mentorOf', o: 'ex:JangGeum' },

    // Roles (Occupations)
    { s: 'ex:KitchenLady', p: 'rdf:type', o: 'ex:Occupation' },
    { s: 'ex:KitchenLady', p: 'label', o: '"나인"' },
    { s: 'ex:SeniorKitchenLady', p: 'rdf:type', o: 'ex:Occupation' },
    { s: 'ex:SeniorKitchenLady', p: 'label', o: '"수석 상궁"' },
    { s: 'ex:HeadKitchenLady', p: 'rdf:type', o: 'ex:Occupation' },
    { s: 'ex:HeadKitchenLady', p: 'label', o: '"최고 상궁"' },
    { s: 'ex:Physician', p: 'rdf:type', o: 'ex:Occupation' },
    { s: 'ex:Physician', p: 'label', o: '"의녀/의관"' },

    // Events
    { s: 'ex:Event_EnterPalace', p: 'rdf:type', o: 'ex:Event' },
    { s: 'ex:Event_EnterPalace', p: 'ex:eventName', o: '"장금의 입궁"' },
    { s: 'ex:Event_EnterPalace', p: 'ex:involves', o: 'ex:JangGeum' },
    { s: 'ex:Event_EnterPalace', p: 'ex:period', o: 'ex:JoseonDynasty' },

    { s: 'ex:Event_Mentorship', p: 'rdf:type', o: 'ex:Event' },
    { s: 'ex:Event_Mentorship', p: 'ex:eventName', o: '"한상궁의 가르침"' },
    { s: 'ex:Event_Mentorship', p: 'ex:involves', o: 'ex:JangGeum' },
    { s: 'ex:Event_Mentorship', p: 'ex:involves', o: 'ex:HanSanggung' },

    { s: 'ex:Event_PoliticalPlot', p: 'rdf:type', o: 'ex:Event' },
    { s: 'ex:Event_PoliticalPlot', p: 'ex:eventName', o: '"궁중 음모"' },
    { s: 'ex:Event_PoliticalPlot', p: 'ex:involves', o: 'ex:ChoiSanggung' },
    { s: 'ex:Event_PoliticalPlot', p: 'ex:involves', o: 'ex:GeumYoung' },
    { s: 'ex:Event_PoliticalPlot', p: 'ex:conflictsWith', o: 'ex:JangGeum' },

    { s: 'ex:Event_Exile', p: 'rdf:type', o: 'ex:Event' },
    { s: 'ex:Event_Exile', p: 'ex:eventName', o: '"장금의 유배"' },
    { s: 'ex:Event_Exile', p: 'ex:involves', o: 'ex:JangGeum' },
    { s: 'ex:Event_Exile', p: 'ex:causedBy', o: 'ex:ChoiSanggung' },

    { s: 'ex:Event_MedicalTraining', p: 'rdf:type', o: 'ex:Event' },
    { s: 'ex:Event_MedicalTraining', p: 'ex:eventName', o: '"의녀 수련"' },
    { s: 'ex:Event_MedicalTraining', p: 'ex:involves', o: 'ex:JangGeum' },
    { s: 'ex:Event_MedicalTraining', p: 'ex:leadsTo', o: 'ex:Physician' },

    { s: 'ex:Event_RoyalTreatment', p: 'rdf:type', o: 'ex:Event' },
    { s: 'ex:Event_RoyalTreatment', p: 'ex:eventName', o: '"왕의 병 치료"' },
    { s: 'ex:Event_RoyalTreatment', p: 'ex:involves', o: 'ex:JangGeum' },
    { s: 'ex:Event_RoyalTreatment', p: 'ex:involves', o: 'ex:JoseonKing' },
    { s: 'ex:Event_RoyalTreatment', p: 'ex:resultsIn', o: 'ex:RoyalRecognition' },

    { s: 'ex:RoyalRecognition', p: 'rdf:type', o: 'ex:Outcome' },
    { s: 'ex:RoyalRecognition', p: 'ex:outcomeName', o: '"대장금 임명"' },

    // Era
    { s: 'ex:JoseonDynasty', p: 'rdf:type', o: 'ex:HistoricalEra' },
    { s: 'ex:JoseonDynasty', p: 'ex:eraName', o: '"조선시대"' }
];
