import { GetCookie } from "../provider/common";
import { getUserInfo } from "../provider/auth";
import Swal from "sweetalert2";

// 전역변수
const axios = require("axios").default;
const MASTER_URL = process.env.MASTER_URL;

export async function registerBoard(type, subject,content,isEmail,filename) {
  
  const data = {
    wr_subject: subject,
    wr_content: content,
    wr_2: isEmail,
    wr_option: null,
    file_name:filename
  };
  try {
    if(type == 'notice'){
      const URL = MASTER_URL + `/api/v2/board?type=notice`;
      const res = await axios
      .post(URL, data, {
        headers: {
          "content-type": "application/json",
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      })
      .then((res) => Swal.fire("공지사항이 등록되었습니다."));
      window.location.href ='/board/notice'  
    } else{
      const URL = MASTER_URL + `/api/v2/board?type=qna`;
      const res = await axios
      .post(URL, data, {
        headers: {
          "content-type": "application/json",
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      })
      .then((res) => Swal.fire("문의글이 등록되었습니다."));
      window.location.href ='/board/qna'
    }
  } catch (e) {
    Swal.fire("등록이 실패하였습니다.");
  }
}

// 게시글 삭제 버튼
export async function deleteBoard(id, mb_id, type) {
  Swal.fire({
    title: "정말 삭제하시겠습니까?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "OK"
  }).then(async (result) => {
    if (result.isConfirmed) {
   // url 변수
   const DELETE_URL = `${MASTER_URL}/api/v2/board/${id}?type=${type}`;

   // 권한 체크
   let res = await getUserInfo()
   if(res.mb_level !== 10 ){
     if(res.mb_id !== mb_id){
       Swal.fire('권한이 없습니다.')
       return
     }
   } 

   try {
     let res = await axios.delete(DELETE_URL)
       if(res.data.data == 'board'){
         Swal.fire('게시글 삭제를 성공했습니다')
         window.location.href ='/board/qna'
       } else if(res.data.data == 'reply'){
         Swal.fire('댓글 삭제를 성공했습니다')
         return res.data.status
       } else if(res.data.data == 'notice'){
         Swal.fire('공지사항 삭제를 성공했습니다')
         window.location.href ='/board/notice'
       }
       return
   } catch (e) {
     Swal.fire("삭제를 실패하였습니다.");
   }
    }
  });
  return
}

// QnA와 공지사항 검색 함수
export async function inputSearch(type, keyword){
  const URL = MASTER_URL + `/api/v2/board?type=${type}&search=${keyword}`;
  try{
    const res = await axios.get(URL,{
      headers: {
        "content-type": "application/json",
        Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
      },
    })
    return res.data.data
  } catch(e){
    Swal.fire('검색 실패')
  }
  return 
}
// QnA와 공지사항 수정 함수
export async function updateBoard(id, contents, type){

  Swal.fire({
    title: "정말 삭제하시겠습니까?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "OK"
  }).then(async (result) => {
    if (result.isConfirmed) {

    // url 변수
    if(type == 'notice'){
      var UPDATE_URL = `${MASTER_URL}/api/v2/board/${id}?type=notice`;
    }else{
      var UPDATE_URL = `${MASTER_URL}/api/v2/board/${id}?type=qna`;
    }
    try {
      const res = await axios.patch(UPDATE_URL, {contents:contents}, {
            headers: {
              "content-type": "application/json",
              Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
            },
          }
        )
        
        Swal.fire('수정을 성공했습니다')
        return res.data.status
    } catch (e) {
      Swal.fire("수정을 실패하였습니다.");
      return 
    }
    }
  });
}
export async function addReplies(no, contents){
  const URL = MASTER_URL + `/api/v2/board?type=qna`;
  const data = { parent_id: no, wr_content: contents };
  try {
   const res = await axios
      .post(URL, data, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer  ${await GetCookie("ondaPcToken")}`,
        },
      })
      return res.status
  } catch (e) {
    console.log(e);
    Swal.fire("등록이 실패하였습니다.");
  }


}