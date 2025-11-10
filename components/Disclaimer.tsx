
import React from 'react';

const Disclaimer: React.FC = () => {
    return (
        <div className="mt-8 p-4 bg-yellow-900/30 text-yellow-300 border border-yellow-700 rounded-lg text-xs text-center">
            <p className="font-bold mb-1">투자 유의사항</p>
            <p>
                본 서비스에서 제공하는 모든 정보는 AI 모델에 의해 생성된 가상 분석이며, 실제 투자 조언이 아닙니다.
                투자에 대한 모든 책임은 투자자 본인에게 있으며, 제공된 정보는 참고용으로만 활용하시기 바랍니다.
            </p>
        </div>
    );
};

export default Disclaimer;
