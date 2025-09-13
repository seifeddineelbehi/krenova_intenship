export default{
    name: 'services',
    title: 'Our Services',
    type: 'document',
    fields: [
        {
            name: 'title',
            title:'Title',
            type:'string',
        },
        {
            name:'description',
            title:'Description',
            type:'text',
        },
        {
            name:'image',
            title:'Image',
            type:'image',
            options: {
                hotspot: true,
            },
        },

    ],
};
