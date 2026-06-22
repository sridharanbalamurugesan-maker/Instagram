const pagination = async (query, page = 1, limit = 5, totalRecord) => {
    page = Number(page);
    limit = Number(limit);

    const skip = (page - 1) * limit;

    const data = await query.skip(skip).limit(limit);

    return {
        data,
        pagination: {
            currentPage: page,
            perPage: limit,
            totalRecord,
            totalPage: Math.ceil(totalRecord / limit)
        }
    };
};
module.exports = pagination;