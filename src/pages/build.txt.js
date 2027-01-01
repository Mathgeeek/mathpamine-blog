// 지금 배포된 커밋. 글 고치기 화면이 저장한 내용이 반영됐는지 확인할 때 쓴다.
export const GET = () => new Response(process.env.WORKERS_CI_COMMIT_SHA ?? '');
