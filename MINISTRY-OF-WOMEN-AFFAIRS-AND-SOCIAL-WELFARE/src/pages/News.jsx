import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import text1Img from '../assets/text1.jpg';
import text2Img from '../assets/text2.jpg';
import text3Img from '../assets/text3.jpg';
import text4Img from '../assets/text4.jpg';
import text5Img from '../assets/text5.jpg';
import text6Img from '../assets/text6.jpg';
import './News.css';

const texts = [
  {
    id: 1,
    image: text1Img,
    title: "I received in audience Nigerian Air Force Officers Wives Association...",
    date: "2025-03-05 07:15:00",
    fullContent: "I received in audience Nigerian Air Force Officers Wives Association and Airmen Wives Association (NAFOWA), who came to familiarize with the ministry yesterday. The Coordinator of NAFOWA, Imo State, who's the wife of the Chief of Air Staff (CAS), Imo State, Bello Rachael Oluwafunmilayo, regretted that their visit to the ministry took a long time coming. She informed that  she and her husband came to Imo state four months ago. She noted that they decided to come to the ministry to stake their commitment to the activities and projects of the state government led by Distinguished Senator Hope Uzodimma. In my response, I welcomed them to the ministry and assured the association that the ministry will work with them, and others similarly situated who will continue to support the ideals of the government that has brought succour to the women of the state. I did tell them that Her Excellency, Barr Mrs Chioma Uzodimma, is committed to bringing all women of Imo State under one umbrella that addresses issues concerning women irrespective of political affiliations and inclinations. I assured them that Imo Government through the office of her First Lady and the Ministry are predisposed to working with women groups as long as those groups are receptive to the vision and dreams of birthing a better and progressive Imo State. I thanked them for their visit and urged them to continue to impact their generation with emulative virtues that will stand women out in our quest to take our rightful place in society. © HH Lady Nkechinyere Ugwu UNJP Commissioner MWASW"
  },
  {
    id: 2,
    image: text2Img,
    title: "Yesterday, I represented Her Excellency, Barr. Mrs. Chioma Uzodimma...",
    date: "2025-03-05 07:15:00",
    fullContent: "Yesterday, I represented Her Excellency, Barr. Mrs. Chioma Uzodimma to grace the 80th birthday of Prof. CBC Ohanuzue, KSC, celebrated at Kelani event centre Owerri. The event, which was chaired by Hon. Justice B. A. Njemanze had political appointees and captains of industries in attendance. The Imo First Lady joined other well-wishers to pray for longevity for Prof. Ohanuzue, who has paid his dues in the development of education in the country. The celebration of life is indeed driven home when the celebrant is alive to witness the gathering of friends and family members pouring encomium on the life and times of an individual. On behalf of Her Excellency, I and my team prayed for good health and God's grace upon the life of the academician and Traditional Prime Minister of Amauzari in Isiala Mbano local government To God be all glory! © HH Lady Nkechinyere Ugwu UNJP Commissioner MWASW March, 2025"
  },
  {
    id: 3,
    image: text3Img,
    title: "INTERNATIONAL WOMENS DAY!! As the International Women's Day is being marked today...",
    date: "2025-03-08 00:00:00",
    fullContent: "INTERNATIONAL WOMENS DAY!! As the International Women's Day is being marked today, 8th of March, let us come together to celebrate this day dedicated to honouring the achievements of women. Many women have made so many contributions towards making society a better place, be it science, politics, family, business, education, etc. This year's theme, 'Accelerate Action', should remind us that we need to come together and collectively activate actions that will launch us to orbit of relevance and career fulfilment. We should be  passionate about seeing women and the girl children take their nature given positions by refusing to accept what society throws at them. In Imo State, through the 3R Government of Distinguished Senator Hope Uzodimma, office of Her Excellency, Chief Barr Mrs Chioma Uzodimma, and the Imo Ministry of Women Affairs and Social Welfare, women are celebrated all year round. This can be seen through the numerous skills and financial empowerment and support geared towards Imo women. Today, I call on all of us to be the light  that accelerates progress towards an equal, sustainable, and peaceful future. A future for all people, for every woman, for every girl, all over the world. Together, we can do it!! Happy International Women's Day celebration to all women of inestimable value,  valour, and virtue. © HH Lady Nkechinyere Ugwu UNJP Commissioner MWASW March 8, 2025"
  },
  {
    id: 4,
    image: text4Img,
    title: "On Wednesday, I represented Her Excellency, Barr Chief Mrs Chioma Uzodimma...",
    date: "2025-03-05 07:15:00",
    fullContent: "On Wednesday, I represented Her Excellency, Barr Chief Mrs Chioma Uzodimma in a one-day Stakeholders forum to accelerate the abandonment of Female Genital Mutilation (FGM) in Oru West with the Theme: Oru West Unites to end FGM held at Oru West LGA. The chairman of Oru West LGA, Engr. Ikenna Adikibe lauded the First Lady, Barr. Chioma Uzodimma and the Women Affairs ministry for their concerted efforts in ensuring the end to FGM, especially facilitating the awareness to the 27 LGAs of the state. He hinted that FGM is not just a harmful practice but equally a violation of the human rights of women and girls that causes irreversible trauma and must be stopped. The resourse persons Mr. Benjamin Mbakwem and Senior Magistrate Ngozi Aboshi respectively spoke on the dangers of FGM and its implications on women and girl children and the legal aspect of the VAPP law that punishes offenders with jail terms. They answered participants' questions and urged them to disabuse their minds that FGM is a good thing. In my response, I did let the participants know that Her Excellency Barrister Mrs Chioma Uzodimma is taking the awareness of zero tolerance to FGM to the 27 LGAs in Imo State because of her passion to seeing the end to FGM and other harmful practices in the communities. I informed them that so far, Imo first lady, the Ministry of women affairs with the collaboration of UNICEF, has, through its efforts, gotten over 60 communities in Imo state to abolish FGM. Her Excellency through me informed them that the State Three-Year Action Plan on ending FGM is being put in motion and will be shared to all LGA's and stakeholders. Uzodimma urged the nurses, maternity centres, and traditional birth attendants to decide to stop the unhealthy practice and enjoined all to join efforts to the abandonment of Female Genital Mutilation in the state. Her Excellency urged organizers of August and Umuada meetings in the state to always speak up and against this generally unaccepted harmful practice in the state. They were called to take the message to the remotest part of the local government and to churches. In her closing remarks, the Chairlady, His Worship Uloma Adikibe, thanked all participants and especially Her Excellency for this laudable program. The participants, through affirmation, committed to the implementation of the State's Action Plan towards eradication of FGM in the state. Also, at the event were the speaker of the council and other counsellors, supervising counsellors, Oru West Woman leader Mrs Ify Obi, and other notable sons and daughters of Oru West. Accompanying me to the event were Hon Maureen Chimara, Mrs Chinwe Nwokeji, Ezinne Mrs Chioma Amadi, and Mrs. Nwosu Ekwutosi Peace. © HH Lady Nkechinyere Ugwu, UNJP Commissioner MWASW"
  },
  {
    id: 5,
    image: text5Img,
    title: "Last week, I received in audience members of the Awesome Unique Ladies Forum...",
    date: "2025-03-05 07:15:00",
    fullContent: "Last week, I received in audience members of the Awesome Unique Ladies Forum in my office who came to familiarize themselves with the ministry. They were led by Lady Nkechi Manus-Kingsley. In each of their remarks, they applauded the state government led by Distinguished Senator Hope Uzodimma and his wife, Barr Mrs Chioma Uzodimma for the policies, projects and programs that are touching lives of Imolites and especially women and children. They committed to supporting the 3R government to continue the good works. They also asked to be carried along in the ministry's activities. In my response, I reiterated Her Excellency's commitment to bringing all Imo women together under one umbrella of love, tolerance, patience, and acceptance of one another irrespective of political affiliations I reminded them that women are unique beings created by God for the sole purpose of being a helper in all spheres. I encouraged them to ensure that those divine roles are not eroded as they work in their homes and public places. I thanked them for coming and urged them to always extend their charitable activities to those who could not pay back. 'That is the actual charity,' I intoned. © HH Lady Nkechinyere Ugwu UNJP Commissioner MWASW March, 5th 2025, 7:15 am"
  },
  {
    id: 6,
    image: text6Img,
    title: "On Saturday, I represented Her Excellency, Chief Barr. Mrs Chioma Uzodimma...",
    date: "2025-03-14 21:07:10",
    fullContent: "On Saturday, I represented Her Excellency, Chief Barr. Mrs Chioma Uzodimma to celebrate the nonagenarian mother, Chief Mrs. Roseline Wilson, as she marked her 90th birthday at Copperfield Hotel, Owerri. Accompanying me in the entourage of Her Excellency are Hon Mrs. Nwosu Uju Jennifer, Chief Julie Egbo, Amb. Mrs. Kate Osigwe, Hon. Mrs. Maureen Chimara, Mrs Chinwe Nwokeji, Ezinne Mrs. Chioma Amadi and Mrs. Nwosu Ekwutosi Peace. The event under the chairmanship of Hon. Justice B. A. Njemanze saw timbers and calibres, including the deputy Governor of Imo state, Lady Chinyere Ekomaru, PHD and her husband, top achelon of the legal profession, and many dignitaries gathering to tap from the grace of long life replete with elegance. Her Excellency extended her enlivening words of encouragement and inspiration to the celebrant and the array of invitees at the event, praying God to give them the benefits and blessings of longevity. Uzodimma wished the 90-year matriarch more good health and longevity of life, praying that she lives to celebrate many more years of birthday. She urged the celebrant to know that her years of life with flourishing health will serve as comfort to all those who want to live long in good health. I and my team were astonished at seeing Chief Mrs. Wilson radiate like a 50 year old. We joined other well wishers to wish her abundant life and tapped into her longevity and good health. We were truly celebrating not just the years in the life of Mrs. Wilson, but the life in her. © HH Lady Nkechinyere Ugwu UNJP Commissioner MWASW"
  }
];

const News = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const text = texts.find((item) => item.id === parseInt(id));

  const shareOnFacebook = () => {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnWhatsApp = () => {
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, '_blank');
  };

  return (
    <Container className="news-container">
      {text ? (
        <>
          <img src={text.image} alt={`Text ${text.id}`} className="news-image" />
          <Typography variant="h5" className="news-title">
            {text.title.split(' ').slice(0, 16).join(' ') + '...'}
          </Typography>
          <Typography variant="body1" className="news-content">
            {text.fullContent}
          </Typography>
          <Typography variant="caption" className="news-date">
            {new Date(text.date).toLocaleString()}
          </Typography>
          <div className="news-footer">
            <Button className="back-button" onClick={() => navigate(-1)}>
              Back
            </Button>
            <div className="share-buttons">
              <Button className="share-button facebook" onClick={shareOnFacebook}>Share on Facebook</Button>
              <Button className="share-button whatsapp" onClick={shareOnWhatsApp}>Share on WhatsApp</Button>
            </div>
          </div>
        </>
      ) : (
        <Typography variant="h6">
          News item not found.
        </Typography>
      )}
    </Container>
  );
};

export default News;