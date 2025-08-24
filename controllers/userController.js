import sql from '../configs/db.js'

export async function getUserCreation(req, res) {
  try {
    const {userId}=req.auth();
    const creations=await  await sql`select * from creations where user_id=${userId} order by created_at desc`;
    res.status(200).json({success: true, creations});
  } catch (error) {
    res.status(500).json({success: false, error: error.message });
  }
}

export async function getPublishedCreation(req, res) {
  try {
    const creations=await  await sql`select * from creations where publish=true order by created_at desc`;
    res.status(200).json({success: true, creations});
  } catch (error) {
    res.status(500).json({success: false, error: error.message });
  }
}

export async function toggleLikeCreation(req, res) {
  try {
    const { id } = req.body;
    const { userId } = req.auth();

    // Check if the creation exists
    const [creation] = await sql`select * from creations where id=${id}`;
    if (!creation) {
      return res.status(404).json({ success: false, error: 'Creation not found' });
    }
    // Check if the user has already liked the creation likes is a array of user id
    const likes = creation.likes || [];
    const liked = likes.includes(userId);
    let message;

    // Toggle the like status
    if (liked) {
      await sql`update creations set likes=array_remove(likes, ${userId}) where id=${id}`;
      message = 'Creation unliked';
    } else {
      await sql`update creations set likes=array_append(likes, ${userId}) where id=${id}`;
      message = 'Creation liked';
    }

    res.status(200).json({ success: true, message });
  } catch (error) {
    res.status(500).json({success: false, error: error.message });
  }
}
