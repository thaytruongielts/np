
import React from 'react';
import { GrammarTopic } from './types';

const InfoCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-blue-50 border-l-4 border-blue-400 p-4 my-4 rounded-r-lg ${className}`}>
        {children}
    </div>
);

const Example: React.FC<{ en: string; vi: string }> = ({ en, vi }) => (
    <blockquote className="border-l-4 border-gray-300 pl-4 py-2 my-4 bg-gray-50 rounded-r-lg not-prose">
        <p className="text-gray-700 font-semibold italic">"{en}"</p>
        <p className="text-gray-500 mt-1">→ {vi}</p>
    </blockquote>
);

const StyledTable: React.FC<{ headers: string[]; data: string[][] }> = ({ headers, data }) => (
    <div className="overflow-x-auto my-6 not-prose">
        <table className="w-full text-sm text-left text-gray-600 border border-gray-200 rounded-lg shadow-sm">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                <tr>
                    {headers.map((header, i) => (
                        <th key={i} scope="col" className="px-6 py-3 font-bold">{header}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data.map((row, i) => (
                    <tr key={i} className="bg-white border-b hover:bg-gray-50">
                        {row.map((cell, j) => (
                            <td key={j} className="px-6 py-4">{cell}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export const grammarTopics: GrammarTopic[] = [
    {
        id: 1,
        title: "Động từ To be",
        content: (
            <>
                <h3>Cách dùng động từ Tobe</h3>
                <p>Sử dụng <strong>Be</strong> khi nói về thông tin cá nhân như: tuổi tác, họ tên, nghề nghiệp, quốc tịch.</p>
                <Example en="I am a student." vi="Tôi là học sinh." />
                <Example en="He is twelve years old." vi="Anh ấy 12 tuổi." />
                <p>Sử dụng <strong>be</strong> trước các cụm từ cố định như: be interested in; be good at, be into, ...</p>
                <Example en="She is good at English." vi="Cô ấy giỏi tiếng Anh." />

                <h3 className="mt-8">Cấu trúc với Động từ Tobe</h3>
                <h4>Thể khẳng định - Affirmative</h4>
                <StyledTable headers={['Full form', 'Short form']} data={[
                    ['I am', "I'm"], ['You are', "You're"], ['He is', "He's"], ['She is', "She's"], ['It is', "It's"],
                    ['We are', "We're"], ['You are', "You're"], ['They are', "They're"]
                ]} />
                <h4>Thể phủ định - Negative</h4>
                <p>Để chuyển thể khẳng định thành thể phủ định, thêm <strong>NOT</strong> sau động từ TOBE.</p>
                <StyledTable headers={['Full form', 'Short form']} data={[
                    ['I am not', "I'm not"], ['You are not', "You aren't"], ['He is not', "He isn't"], ['She is not', "She isn't"],
                    ['It is not', "It isn't"], ['We are not', "We aren't"], ['You are not', "You aren't"], ['They are not', "They aren't"]
                ]} />
                <h4>Thể nghi vấn - Questions</h4>
                <StyledTable headers={['Question', 'Short answers (Affirmative)', 'Short answers (Negative)']} data={[
                    ['Am I ...?', 'Yes, I am.', "No, I'm not."],
                    ['Are you...?', 'Yes, you are.', "No, you aren't."],
                    ['Is he...?', 'Yes, he is.', "No, he isn't."],
                    ['Is she...?', 'Yes, she is.', "No, she isn't."],
                    ['Is it...?', 'Yes, it is.', "No, it isn't."],
                    ['Are we...?', 'Yes, we are.', "No, we aren't."],
                    ['Are you...?', 'Yes, you are.', "No, you aren't."],
                    ['Are they...?', 'Yes, they are.', "No, they aren't."]
                ]} />
                <InfoCard>
                    <strong>Lưu ý:</strong> Khi trả lời câu nghi vấn, không có dạng viết tắt của câu trả lời khẳng định.
                    <br />
                    Ví dụ: Are you a student? - <strong>Yes, I am.</strong> (NOT <del>Yes, I'm.</del>)
                </InfoCard>
            </>
        )
    },
    {
        id: 2,
        title: "Đại từ nhân xưng & Tính từ sở hữu",
        content: (
             <>
                <h3>Đại từ nhân xưng (Subject Pronouns)</h3>
                <p>Đại từ nhân xưng làm chủ ngữ trong câu.</p>
                <h3>Tính từ sở hữu (Possessive Adjectives)</h3>
                <p>Tính từ sở hữu chỉ sự sở hữu của người hoặc vật và luôn đứng trước một danh từ.</p>
                <StyledTable headers={['Đại từ nhân xưng', 'Tính từ sở hữu']} data={[
                    ['I', 'my'], ['You', 'your'], ['He', 'his'], ['She', 'her'],
                    ['It', 'its'], ['We', 'our'], ['You', 'your'], ['They', 'their']
                ]} />
                <Example en="I am in class 6A. My class has 35 students." vi="Tôi là học sinh lớp 6A. Lớp của tôi có 35 học sinh." />
            </>
        )
    },
    {
        id: 3,
        title: "Sở hữu cách - Possessive 's",
        content: (
            <>
                <h3>Sở hữu cách là gì?</h3>
                <p>Sở hữu cách được dùng để chỉ sự sở hữu hay một mối liên hệ giữa 2 hay nhiều đối tượng. Ta viết: <strong>(A’s B)</strong></p>
                <ul>
                    <li>B thuộc sở hữu của A, B thuộc về A. (B thường là chỉ vật.)</li>
                </ul>
                <Example en="Linda’s bag" vi="Túi của Linda" />
                <ul>
                    <li>B có mối quan hệ nào đó với A. (B thường là người.)</li>
                </ul>
                <Example en="Linda’s brother" vi="Anh trai của Linda" />
                
                <h3 className="mt-8">Cách dùng sở hữu cách</h3>
                <ul>
                    <li>Ta thêm <strong>'s</strong> vào sau danh từ số ít.</li>
                </ul>
                <Example en="Lisa’s album is very beautiful." vi="Album của Lisa rất đẹp." />
                <ul>
                    <li>Ta chỉ thêm dấu lược <strong>'</strong> vào sau danh từ số nhiều có tận cùng là “s”.</li>
                </ul>
                <Example en="The teachers’ room is next to the library." vi="Phòng của các giáo viên ở cạnh thư viện." />
                <ul>
                    <li>Ta thêm <strong>'s</strong> vào sau danh từ số nhiều không có tận cùng là “s” (danh từ bất quy tắc).</li>
                </ul>
                <Example en="The shop sells children’s toys." vi="Cửa hàng bán đồ chơi của trẻ em." />
            </>
        )
    },
    {
        id: 4,
        title: "Đại từ sở hữu - Possessive pronouns",
        content: (
            <>
                <h3>Đại từ sở hữu là gì?</h3>
                <p>Đại từ sở hữu thay thế cho <strong>tính từ sở hữu + danh từ</strong> đã đề cập trước đó để tránh lặp từ. Nó đứng một mình.</p>
                 <StyledTable headers={['Đại từ nhân xưng', 'Đại từ sở hữu']} data={[
                    ['I', 'mine'], ['You', 'yours'], ['He', 'his'], ['She', 'hers'],
                    ['It', 'its'], ['We', 'ours'], ['You', 'yours'], ['They', 'theirs']
                ]} />
                <Example en="This is my book. That book is yours. (yours = your book)" vi="Đây là sách của tôi. Quyển sách kia là của bạn."/>
            </>
        )
    },
    {
        id: 5,
        title: "Đại từ chỉ định this, that, these, those",
        content: (
            <>
                <p>Đại từ chỉ định được dùng để chỉ ra người hoặc vật cụ thể.</p>
                <ul>
                    <li><strong>This / That</strong> được dùng với danh từ số ít.</li>
                    <li><strong>These / Those</strong> được dùng với danh từ số nhiều.</li>
                    <li><strong>This / These</strong> dùng để chỉ danh từ ở gần người nói (Đây).</li>
                    <li><strong>That / Those</strong> dùng để chỉ danh từ ở xa người nói (Đó, Kia).</li>
                </ul>
                 <StyledTable headers={['Vị trí', 'Số ít', 'Số nhiều']} data={[
                    ['Gần (Here)', 'This', 'These'],
                    ['Xa (There)', 'That', 'Those']
                ]} />
                 <Example en="This is an apple." vi="Đây là một quả táo."/>
                 <Example en="These are my books." vi="Đây là những quyển sách của tôi."/>
                 <Example en="That is her house." vi="Kia là nhà của cô ấy."/>
                 <Example en="Those boys are my friends." vi="Những cậu bé kia là bạn của tôi."/>
            </>
        )
    },
    {
        id: 6,
        title: "Cấu trúc There is, There are & How many",
        content: (
             <>
                <h3>Cách dùng There's, There are</h3>
                <p>Dùng <strong>There is / There are</strong> để nói về sự tồn tại hoặc hiện diện của một người hoặc một vật nào đó.</p>
                <ul>
                    <li><strong>There is (There's)</strong> đi với danh từ số ít.</li>
                    <li><strong>There are</strong> đi với danh từ số nhiều.</li>
                </ul>
                <Example en="There is a new bridge in my town." vi="Có một cây cầu mới ở thị trấn của tôi."/>
                <Example en="There are some new flats near my school." vi="Có nhiều căn hộ mới ở gần trường tôi."/>
                <Example en="There isn't an apple in the fridge." vi="Không có quả táo nào ở trong tủ lạnh."/>
                
                <h3 className="mt-8">Cấu trúc câu hỏi</h3>
                <ul>
                    <li><strong>Is there + a/ an + danh từ số ít?</strong>: Có một… phải không?</li>
                    <li><strong>Are there + any + danh từ số nhiều?</strong>: Có… phải không?</li>
                    <li><strong>How many + danh từ số nhiều + are there?</strong>: Có bao nhiêu…?</li>
                </ul>
                
                <InfoCard>
                    <strong>Quy tắc trả lời:</strong>
                    <ol className="list-decimal list-inside ml-4 mt-2">
                        <li>Chúng ta dùng “any” với câu hỏi và câu phủ định.</li>
                        <li>Chúng ta dùng “Yes, there is” và “No, there isn’t” với các danh từ số ít.</li>
                        <li>Chúng ta sử dụng “Yes, there are” và “No, there aren’t” với danh từ số nhiều.</li>
                    </ol>
                </InfoCard>
            </>
        )
    },
    {
        id: 7,
        title: "Mạo từ xác định & không dùng mạo từ",
        content: (
            <>
                <h3>Mạo từ xác định "the"</h3>
                <p>Chúng ta dùng <strong>“the”</strong> để nói về một thứ cụ thể, tức là cả người nói và người nghe đều biết đang đề cập đến đối tượng nào.</p>
                <Example en="There are lots of things to do on the cruise ship." vi="Có rất nhiều thứ để làm trên (con) tàu du lịch (này). (Cả người nói và nghe đều biết đó là tàu nào)" />
                
                <h3 className="mt-8">Không dùng mạo từ (Zero article)</h3>
                <p>Chúng ta không sử dụng mạo từ khi nói về các thứ một cách chung chung, không cụ thể.</p>
                <Example en="My mom likes cooking Thai food." vi="Mẹ tôi thích nấu món ăn Thái. (Nói chung, không phải một món cụ thể)" />
                <Example en="I love listening to music." vi="Tôi thích nghe nhạc. (Nói chung)" />
            </>
        )
    },
    {
        id: 8,
        title: "So sánh hơn với tính từ",
        content: (
            <>
                <h3>Cách dùng cấu trúc so sánh hơn</h3>
                <p>Dùng tính từ dạng so sánh hơn để so sánh giữa hai vật, nơi chốn hay người. Tính từ so sánh hơn thường được theo sau bởi <strong>than</strong>.</p>
                <Example en="This park is quieter than that park." vi="Công viên này thì yên tĩnh hơn công viên kia."/>
                <Example en="Lan is more hard-working than Mai." vi="Lan thì chăm chỉ hơn Mai."/>
                
                <h3 className="mt-8">Cấu trúc so sánh hơn</h3>
                <ul>
                    <li><strong>Tính từ ngắn:</strong> S + V + adj-er + than + O.</li>
                    <li><strong>Tính từ dài:</strong> S + V + more + adj + than + O.</li>
                </ul>

                <h4 className="mt-6">Cách thêm đuôi -er</h4>
                 <ul className="list-disc list-inside space-y-2">
                    <li>Với tính từ có 1 âm tiết: thêm <strong>-er</strong> (long → longer, tall → taller).</li>
                    <li>Tính từ kết thúc bằng <strong>-e</strong>: chỉ thêm <strong>-r</strong> (large → larger).</li>
                    <li>Tính từ kết thúc bằng phụ âm + <strong>-y</strong>: đổi <strong>-y</strong> thành <strong>-i</strong> rồi thêm <strong>-er</strong> (happy → happier, dry → drier).</li>
                    <li>Tính từ có dạng phụ âm + nguyên âm + phụ âm: gấp đôi phụ âm cuối rồi thêm <strong>-er</strong> (big → bigger, hot → hotter).</li>
                </ul>
                
                <h4 className="mt-6">Tính từ bất quy tắc</h4>
                <StyledTable headers={['Tính từ', 'So sánh hơn']} data={[
                    ['good', 'better'],
                    ['bad', 'worse'],
                    ['far', 'farther/further'],
                    ['little', 'less'],
                    ['many/much', 'more']
                ]} />
            </>
        )
    },
    {
        id: 9,
        title: "Thì hiện tại đơn",
        content: (
            <>
                <p>Thì hiện tại đơn (Simple Present) dùng để diễn tả một sự thật hiển nhiên, một chân lý, một hành động lặp đi lặp lại theo thói quen, hoặc một lịch trình.</p>
                
                <h3 className="mt-8">Cách dùng</h3>
                <ul>
                    <li>Hỏi và trả lời về thói quen, lịch trình.</li>
                    <li>Diễn tả một sự thật hiển nhiên.</li>
                    <li>Nói về cảm xúc, suy nghĩ ở hiện tại.</li>
                </ul>

                <h3 className="mt-8">Công thức</h3>
                <h4>Với động từ 'tobe' (am/is/are)</h4>
                <StyledTable headers={['Loại câu', 'Công thức']} data={[
                    ['Khẳng định (+)', 'S + am/is/are + ...'],
                    ['Phủ định (-)', 'S + am/is/are + not + ...'],
                    ['Nghi vấn (?)', 'Am/Is/Are + S + ...?']
                ]} />

                <h4 className="mt-6">Với động từ thường</h4>
                <StyledTable headers={['Loại câu', 'Công thức']} data={[
                    ['Khẳng định (+)', 'S + V(s/es) + ...'],
                    ['Phủ định (-)', 'S + do/does + not + V(nguyên thể) + ...'],
                    ['Nghi vấn (?)', 'Do/Does + S + V(nguyên thể) + ...?']
                ]} />

                <h3 className="mt-8">Cách thêm s/es vào động từ</h3>
                 <ul className="list-disc list-inside space-y-2">
                    <li>Động từ kết thúc bằng <strong>-o, -s, -ss, -sh, -ch, -x, -z</strong> → Thêm <strong>-es</strong> (go → goes, teach → teaches).</li>
                    <li>Động từ kết thúc bằng phụ âm + <strong>-y</strong> → Đổi <strong>-y</strong> thành <strong>-i</strong> và thêm <strong>-es</strong> (study → studies, fly → flies).</li>
                    <li>Động từ kết thúc bằng nguyên âm + <strong>-y</strong> → Thêm <strong>-s</strong> (play → plays, say → says).</li>
                    <li>Các trường hợp còn lại → Thêm <strong>-s</strong>.</li>
                    <li>Trường hợp đặc biệt: <strong>have</strong> → <strong>has</strong>.</li>
                </ul>

                <h3 className="mt-8">Dấu hiệu nhận biết</h3>
                <p>Trong câu thường chứa các trạng từ chỉ tần suất:</p>
                <p><strong>always, usually, often, sometimes, never, every day/week/month...</strong></p>
                <Example en="She always arrives at work early." vi="Cô ấy luôn luôn đến chỗ làm sớm." />
            </>
        )
    }
];
